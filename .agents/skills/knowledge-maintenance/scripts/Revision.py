"""Validate the current knowledge release and its working-tree snapshot."""

from datetime import date
import hashlib
import os
from pathlib import Path
import re


VERSION = r"V(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)"
NOTE = re.compile(r"\d{4}-\d{2}-\d{2}_Knowledge_Base_(" + VERSION + r")\.md")
DIGEST = re.compile(rb"(?m)^- Revision digest: `([0-9a-f]{64}|pending)`$")


def number(version):
    return tuple(map(int, version[1:].split(".")))


def snapshot(v, note):
    # Use Git's relative paths, including new shared files before staging.
    paths = v.run_git("ls-files", "-z", "--cached", "--others", "--exclude-standard")
    if paths.returncode:
        v.error("revision.git", "README.md", "Cannot enumerate shared files.")
        return ""
    digest = hashlib.sha256()
    included_note = False
    for name in sorted(set(paths.stdout.split(b"\0")) - {b""}):
        rel = os.fsdecode(name)
        parts = Path(rel).parts
        if v.is_local_only(rel) or "__pycache__" in parts or rel.endswith((".pyc", ".pyo")):
            continue
        if (len(parts) == 3 and parts[0].casefold() == "history" and parts[1] == "workflow-observations"
                and parts[2].endswith(".md") and parts[2] != "README.md"):
            continue
        path = v.root / rel
        try:
            if path.is_symlink() or not v.allowed_target(path.resolve()):
                v.error("revision.path", rel, "A shared revision must use repository files.")
                continue
            if not path.is_file():
                continue  # Working-tree deletion. The previous digest included this path.
            data = path.read_bytes()
            if path == note:
                included_note = True
                data = DIGEST.sub(b"- Revision digest: `pending`", data)
            digest.update(name + b"\0" + hashlib.sha256(data).digest())
        except (OSError, RuntimeError):
            v.error("revision.read", rel, "Cannot read shared file for revision validation.")
    if not included_note:
        v.error("revision.note_excluded", note, "The current release note must be included in the shared revision.")
    return digest.hexdigest()


def check_revision(v, prepare=False):
    """Never write a version during validation or permit re-issuing a completed release."""
    readme = v.root / "README.md"
    body = v.owner_section(readme, "knowledge-base-version")

    def field(text, key, pattern):
        values = re.findall(r"^- " + re.escape(key) + r": (.*)$", text, re.M)
        match = re.fullmatch(pattern, values[0]) if len(values) == 1 else None
        if not match:
            raise ValueError("Missing, duplicate or invalid " + key)
        return match[1]

    def release_fields(body):
        current = field(body, "Current release", r"`(" + VERSION + r")`")
        previous = field(body, "Previous release", r"`(" + VERSION + r")`")
        if field(body, "Repository version", r"`Website_Lab_(" + VERSION + r")`") != current:
            raise ValueError("Repository version disagrees with current release")
        released = field(body, "Released", r"(\d{4}-\d{2}-\d{2})")
        date.fromisoformat(released)
        if field(body, "Updated", r"(.+)") != released:
            raise ValueError("Update and release dates disagree")
        rel = f"History/repository/{released}_Knowledge_Base_{current}.md"
        if field(body, "Release notes", r"\[Website_Lab " + re.escape(current) + r"\]\((.+)\)") != rel:
            raise ValueError("Release notes link disagrees with version or date")
        return current, previous, released, rel

    def note_digest(text):
        text = "\n".join(v.prose_lines(text))
        if (field(text, "Version", r"`Website_Lab_(" + VERSION + r")`") != current
                or field(text, "Previous release", r"`(" + VERSION + r")`") != previous
                or field(text, "Release date", r"(.+)") != released):
            raise ValueError("Release note metadata disagrees with README")
        return field(text, "Revision digest", r"`([a-f0-9]{64}|pending)`")

    try:
        current, previous, released, rel = release_fields(body)
        note = v.root / rel
        if not note.is_file() or note.is_symlink() or not v.allowed_target(note.resolve()):
            raise ValueError("Current release note is missing or unsafe")
        records = [p for p in note.parent.iterdir() if NOTE.fullmatch(p.name) and p.is_file() and not p.is_symlink()]
        versions = [NOTE.fullmatch(p.name)[1] for p in records]
        others = [ver for ver in versions if ver != current]
        if (len(set(versions)) != len(versions) or previous not in others or number(previous) >= number(current)
                or max(others, key=number) != previous):
            raise ValueError("Current and previous releases must be the latest two distinct versions")
        previous_note = next(p for p in records if NOTE.fullmatch(p.name)[1] == previous)
        if released < previous_note.name[:10]:
            raise ValueError("Release date predates the previous version")
        prior_digest = DIGEST.search(previous_note.read_bytes())
        if prior_digest and prior_digest[1] == b"pending":
            raise ValueError("The preceding revision is unfinished")
        actual = note_digest(v.read_text(note))
    except (ValueError, OSError) as exc:
        v.error("revision.metadata", readme, str(exc) + ".")
        return None

    head = v.run_git("show", "HEAD:README.md")
    committed = "\n".join(v.prose_lines(head.stdout.decode("utf-8", errors="replace")))
    before = re.search(r"(?m)^- Current release: `(V[\d.]+)`", committed)
    if before:
        prior = before[1]
        if re.fullmatch(VERSION, prior) and number(current) <= number(prior):
            old = v.run_git("show", "HEAD:" + rel)
            try:
                # A committed draft can finish only under its original release identity.
                recorded = note_digest(old.stdout.decode("utf-8"))
                if recorded == "pending" and release_fields(committed) != (current, previous, released, rel):
                    raise ValueError("Different release")
            except ValueError:
                recorded = None
            if current != prior or not recorded or (recorded != "pending" and (recorded != actual or prepare)):
                v.error("revision.reused", note, "Advance the version. A recorded release cannot be restamped.")
                return None
    if prepare and actual != "pending":
        v.error("revision.reused", note, "Prepare a new version with a pending digest.")
        return None
    expected = snapshot(v, note)
    if not prepare and actual != expected:
        v.error("revision.changed", note, "Shared files changed. Complete a new version and its release note.")
    return expected
