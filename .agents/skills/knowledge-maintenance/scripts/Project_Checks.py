"""Read-only validation of explicitly selected local Content Library projects."""

from __future__ import annotations

from pathlib import Path
import re
from urllib.parse import unquote


_LIBRARIES = ("Content_Library", "content-library")
_EXCLUDED = {"website_materials", "project_information", "history", "history.md"}
_ARCHIVE = re.compile(r"(?:^|[-_ ])(?:backups?|archives?|archived)(?:$|[-_ ])", re.I)
_LINK = re.compile(r"!?\[[^\]]*\]\((<[^>]+>|(?:[^()]|\([^()]*\))*)\)")


def _children(directory, skipped):
    """Never descend into a symlink, legacy workspace, archive or shared listing."""
    for item in sorted(directory.iterdir()):
        if (item.name.startswith(".") or item.is_symlink()
                or item.name.casefold() in _EXCLUDED or _ARCHIVE.search(item.stem)):
            skipped.add(item)
            continue
        yield item


def _discover(root, skipped):
    """A project owns its tree, including a possible Work_Document manifest."""
    def visit(directory):
        children = list(_children(directory, skipped))
        entries = {p.name: p for p in children}
        manifests = [p for p in children if p.name == "PROJECT.md" and p.is_file()]
        work = entries.get("Work_Document")
        if work and work.is_dir():
            nested = work / "PROJECT.md"
            if not nested.is_symlink() and nested.is_file():
                manifests.append(nested)

        # A category has no project owners of its own. Stop at each project
        # boundary so assets and checklist subfolders never become projects.
        folders = [p for p in children if p.is_dir()]
        owners = {"Work_Document", "STATUS.md", "RECOVERY.md", "checklist"}
        if manifests or not folders or owners & entries.keys():
            yield directory, manifests
        else:
            for folder in folders:
                yield from visit(folder)

    for name in _LIBRARIES:
        library = root / name
        if library.is_symlink():
            skipped.add(library)
        elif library.is_dir():
            for folder in _children(library, skipped):
                if folder.is_dir():
                    yield from visit(folder)


def _matches(root, selector, directory, manifests):
    if selector == "all":
        return True
    choice = Path(selector)
    if len(choice.parts) == 1:
        return choice.name.casefold() == directory.name.casefold()
    for path in (directory, *manifests, *(p.parent for p in manifests)):
        relative = path.relative_to(root)
        if choice in (relative, Path(*relative.parts[1:])):
            return True
    return False


def _documents(directory, skipped):
    for item in _children(directory, skipped):
        if item.is_dir():
            yield from _documents(item, skipped)
        elif item.suffix.casefold() == ".md" and item.is_file():
            yield item


class _ProjectScope:
    """Scope the existing state and contract validators to one private project."""

    def project_manifests(self):
        return [self.manifest]

    def markdown_files(self):
        return self.documents

    def add(self, severity, code, path, message):
        # Shared diagnostics can quote arbitrary cell values, links or OS paths.
        if code.startswith(("component_contract.", "visual_contract.", "file.")):
            message = message.partition(": ")[0]
        super().add(severity, code, path, message)

    def resolve_link(self, source, target):
        # Check each original segment before normalization. A link through
        # symlink/../file must never be treated as a direct reference to file.
        raw, _, anchor = target.partition("#")
        raw = unquote(raw.partition("?")[0])
        if not raw:
            return source, unquote(anchor)
        if Path(raw).is_absolute() or "\x00" in raw:
            return None, ""
        candidate = source.parent
        for part in Path(raw).parts:
            if part == "..":
                if candidate == self.root:
                    return None, ""
                candidate = candidate.parent
            else:
                candidate /= part
                if candidate.is_symlink() or (part.startswith(".") and part != ".agents"):
                    return None, ""
        return candidate, unquote(anchor)

    def allowed_target(self, path):
        # A link may establish that an adjacent file exists. Never load a
        # different private project as a state owner or evidence document.
        if path is None or not path.is_relative_to(self.root):
            return False
        parts = path.relative_to(self.root).parts
        if len(parts) > 2 and parts[0].casefold() in ("content_library", "content-library"):
            if parts[1:] == ("Project_Information", self.directory.name + ".md"):
                return True
            return (path.is_relative_to(self.directory)
                    and not any(_ARCHIVE.search(p) or p.casefold() == "website_materials"
                                for p in path.relative_to(self.directory).parts))
        return True

    def _unique(self, text, path, role, names):
        for field in names:
            pattern = r"^[ \t]*(?:-[ \t]*)?" + re.escape(field) + ":"
            matches = re.findall(pattern, text, re.I | re.M)
            if len(matches) > 1:
                self.error("state.duplicate_field", path, f"{role} declares {field} {len(matches)} times.")
            if field in ("Active request", "State reference") and len(_LINK.findall(self.field(text, field) or "")) > 1:
                self.error("state.ambiguous_pointer", path, f"{role} links {field} to multiple targets.")

    def check_unique_state(self):
        text = "\n".join(self.prose_lines(self.read_text(self.manifest)))
        roles = ("Current status owner", "Recovery owner")
        self._unique(text, self.manifest, "Manifest", ("State schema", *roles))
        seen = set()
        for role in roles:
            value = self.field(text, role) or ""
            if len(_LINK.findall(value)) > 1:
                self.error("state.ambiguous_owner", self.manifest, f"{role} links to multiple targets.")
            point = self.pointer(self.manifest, value)
            if not point or point[0] == "none":
                continue  # The shared validator reports invalid or absent owners.
            path, fragment = Path(point[0]), point[1]
            if path not in self.documents or point in seen:
                self.error("state.ambiguous_owner", self.manifest, f"{role} needs a distinct current owner in this project.")
                continue
            seen.add(point)
            section = self.owner_section(path, fragment)
            self._unique(section, path, role, ("State revision", "Active request", "State reference",
                                                "Closeout schema", "Observation"))

    def check_local_links(self, coverage):
        for path in self.documents:
            for number, line in enumerate(self.prose_lines(self.read_text(path)), 1):
                for raw in _LINK.findall(line):
                    target = self.extract_target(raw)
                    if not target or target.lower().startswith(("https://", "http://", "tel:", "data:", "mailto:")):
                        continue
                    coverage["links_checked"] += 1
                    dest, anchor = self.resolve_link(path, target)
                    location = f"{self.rel(path)}:{number}"
                    if dest is None:
                        self.error("project.unsafe_link", location, "Local link leaves the allowed workspace or uses a symlink.")
                    elif not dest.exists():
                        self.error("markdown.broken_link", location, "Local file or directory is missing.")
                    elif (anchor and dest.suffix.casefold() == ".md"
                          and (not self.allowed_target(dest) or anchor.casefold() not in self.heading_anchors(dest))):
                        self.error("markdown.broken_anchor", location, "Local heading is missing or outside the selected scope.")
                    else:
                        continue
                    coverage["links_unresolved"] += 1


def check_projects(v, selector):
    """Check a project by name, relative directory/manifest path, or 'all'."""
    coverage = dict(projects_checked=0, projects_skipped=0, projects_unresolved=0,
                    local_documents=0, checklists_checked=0, paths_skipped=0,
                    local_documents_with_han=0, local_documents_with_han_prose=0,
                    links_checked=0, links_unresolved=0)

    skipped = set()

    class ProjectValidator(_ProjectScope, type(v)):
        pass

    try:
        projects = list(_discover(v.root, skipped))
        selected = [(folder, files) for folder, files in projects
                    if _matches(v.root, selector, folder, files)]
        coverage["projects_skipped"] = len(projects) - len(selected)
        if not selected or (selector != "all" and len(selected) != 1):
            coverage["projects_unresolved"] = len(selected) or 1
            if selected:
                v.error("project.ambiguous", "Content Library", "Multiple projects match. Specify a relative project path.")
            else:
                v.error("project.not_found", "Content Library", "No eligible local project matched the selection.")
            coverage["paths_skipped"] = len(skipped)
            return coverage

        for directory, manifests in selected:
            if len(manifests) != 1:
                coverage["projects_unresolved"] += 1
                if manifests:
                    v.error("project.ambiguous", directory, "Both project root and Work_Document declare a manifest.")
                else:
                    v.error("project.manifest_missing", directory, "No current PROJECT.md in project root or Work_Document.")
                continue
            local = ProjectValidator(v.root, v.config, v.strict)
            local.scope = "local"
            local.directory, local.manifest = directory, manifests[0]
            local.documents = list(_documents(directory, skipped))
            coverage["projects_checked"] += 1
            coverage["local_documents"] += len(local.documents)
            coverage["checklists_checked"] += len(local.checklist_documents())
            raw, prose = local.language_counts(local.documents)
            coverage["local_documents_with_han"] += raw
            coverage["local_documents_with_han_prose"] += prose
            local.check_unique_state()
            local.check_current_state()
            local.check_local_links(coverage)
            local.check_contract_applicability()
            local.check_component_contracts()
            local.check_visual_contracts()
            v.findings.extend(local.findings)
    except OSError:
        coverage["projects_unresolved"] += 1
        v.error("project.unreadable", "Content Library", "Unable to finish the local project scan.")
    coverage["paths_skipped"] = len(skipped)
    return coverage
