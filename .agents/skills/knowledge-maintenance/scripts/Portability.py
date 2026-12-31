"""Check repository paths against Git spelling without resolving links through the host OS."""

from __future__ import annotations

import ast
from collections import defaultdict
import fnmatch
import os
import posixpath
import re
from urllib.parse import unquote


POLICY = ".knowledge-validation.json"
SCRIPTS = ".agents/skills/knowledge-maintenance/scripts/"


def _policy_paths(v):
    """Read only routed fields. Locate repeated JSON strings in their original order."""
    file = v.root / POLICY
    text = v.read_text(file) if file.is_file() else ""
    tokens = iter(re.finditer(r'"(?:[^"\\]|\\.)*"', text))

    def strings(obj, path=()):
        if isinstance(obj, dict):
            for key, value in obj.items():
                yield path, key
                yield from strings(value, (*path, key))
        elif isinstance(obj, list):
            for value in obj:
                yield from strings(value, path)
        elif isinstance(obj, str):
            yield path, obj

    # Dict order matches the JSON decoder. Consume unrelated strings too so a
    # retired route with the same spelling cannot take an active route's line.
    for fields, value in strings(v.config):
        token = next(tokens, None)
        if not fields:
            continue
        section = fields[0]
        literal_path = "/" in value or value.partition("#")[0].casefold().endswith(".md")
        if section == "required_routes" or (
            section == "required_path_terms" and (len(fields) == 1 or literal_path)
        ) or (section == "immutable_archives" and len(fields) == 1) or (
            section == "semantic_markdown_migrations" and fields[-1] == "destination"
        ):
            line = 1 + text.count("\n", 0, token.start()) if token else 1
            yield line, value


def _code_paths(v, path):
    """Check static validator lookups, excluding tests, comments and dynamic paths."""
    try:
        tree = ast.parse(v.read_text(v.root / path))
    except SyntaxError as exc:
        v.error("portability.syntax", f"{path}:{exc.lineno}", "Cannot inspect static paths.")
        return
    covered = set()
    for node in ast.walk(tree):
        if node in covered:
            continue
        if isinstance(node, ast.JoinedStr):
            covered.update(node.values)
        if isinstance(node, ast.Compare) and isinstance(node.left, ast.Call):
            # A case-folded comparison key is not a path used to open a file.
            if getattr(node.left.func, "attr", None) in {"casefold", "lower", "upper"}:
                covered.update(node.comparators)
        if isinstance(node, ast.Constant) and isinstance(node.value, str) and "/" in node.value:
            yield node.lineno, node.value
        elif isinstance(node, ast.BinOp) and isinstance(node.op, ast.Div):
            # Include pathlib chains such as self.root / "Area" / "README.md".
            parts = []
            cursor = node
            while (isinstance(cursor, ast.BinOp) and isinstance(cursor.op, ast.Div)
                   and isinstance(cursor.right, ast.Constant) and isinstance(cursor.right.value, str)):
                parts.append(cursor.right.value)
                cursor = cursor.left
            if parts and (getattr(cursor, "attr", None) or getattr(cursor, "id", None)) == "root":
                covered.update(ast.walk(node))
                yield node.lineno, "/".join(reversed(parts))


MARKDOWN = re.compile(
    r"(?<!\\)\[[^\]]*\]\((?P<link>(?:[^()]|\([^()]*\))*)\)"
    r"|^ {0,3}\[[^\]]+\]:\s*(?P<reference>.+)"
    r"|(?P<ticks>`+)(?P<literal>.+?)(?P=ticks)"
)


def _markdown_paths(v, source, roots):
    active = not v.inactive(source)
    prose = "\n".join(v.prose_lines(v.read_text(v.root / source)))
    prose = re.sub(r"<!--.*?-->", lambda m: "\n" * m[0].count("\n"), prose, flags=re.S)
    for number, line in enumerate(prose.splitlines(), 1):
        for match in MARKDOWN.finditer(line):
            base = posixpath.dirname(source)
            if match["literal"] is not None:
                raw = match["literal"]
                if (not active or raw == "path.md#heading" or "](" in raw
                        or ("/" not in raw and "." not in raw)):
                    continue
                if raw.partition("/")[0].casefold() in roots and "/" in raw:
                    base = ""
                yield "inline", number, base, raw
            else:
                target = v.extract_target(match["link"] or match["reference"] or "")
                yield "links", number, base, target


def check_portability(v) -> dict[str, int]:
    """Add case diagnostics alongside normal existence, anchor and archive checks."""
    counts = dict(tracked_files=0, untracked_files=0, case_conflicts=0, markdown_files=0)
    for kind in ("links", "inline", "policy", "code"):
        counts[kind + "_checked"] = counts[kind + "_mismatches"] = 0
    files = set()
    private = [p.casefold() for p in v.config.get("local_only_path_globs", [])]
    for key, flag in (("tracked_files", "--cached"), ("untracked_files", "--others")):
        result = v.run_git("ls-files", "-z", flag, "--exclude-standard")
        if result.returncode:
            v.error("portability.git", ".git", "Cannot enumerate repository paths with Git.")
            return counts
        batch = {os.fsdecode(p) for p in result.stdout.split(b"\0") if p}
        shared = {p for p in batch if not any(fnmatch.fnmatchcase(p.casefold(), g) for g in private)}
        counts[key] = len(shared)
        files.update(shared)

    # Preserve the full indexed parent of each source even on a filesystem that
    # presents two differently capitalized directories as one.
    spellings = defaultdict(set)
    for path in files:
        while path:
            spellings[path.casefold()].add(path)
            path = posixpath.dirname(path)
    for _, names in sorted(spellings.items()):
        # Report a split once at the segment where the spelling diverged.
        if len({posixpath.basename(n) for n in names}) > 1 or len(names & files) > 1:
            counts["case_conflicts"] += 1
            v.error("portability.collision", ".git", "Mixed-case entries: " + ", ".join(sorted(names)))

    def check(kind, source, line, base, target):
        path = unquote(re.split(r"[?#]", target, maxsplit=1)[0])
        if (not path or re.match(r"^(?:/|[a-zA-Z][\w+.-]*:)", path)
                or any(c in path for c in "<>{}*")):
            return
        resolved = posixpath.normpath(posixpath.join(base, path))
        matches = spellings.get(resolved.casefold())
        if not matches:
            return  # Shared validation handles missing paths. Ignore private and ignored files.
        counts[kind + "_checked"] += 1
        if resolved not in matches:
            counts[kind + "_mismatches"] += 1
            v.error("portability." + kind, f"{source}:{line}",
                    f"{resolved} differs from Git spelling {', '.join(sorted(matches))}.")

    for line, target in _policy_paths(v):
        check("policy", POLICY, line, "", target)
    for source in sorted(files):
        path = v.root / source
        if path.is_symlink() or not path.is_file() or not v.allowed_target(path.resolve()):
            continue
        if source.casefold().endswith(".md") and not v.matches(source, "skip_markdown_link_globs"):
            counts["markdown_files"] += 1
            for kind, line, base, target in _markdown_paths(v, source, spellings):
                check(kind, source, line, base, target)
        elif source.startswith(SCRIPTS) and source.endswith(".py"):
            for line, target in _code_paths(v, source):
                check("code", source, line, "", target)
    return counts
