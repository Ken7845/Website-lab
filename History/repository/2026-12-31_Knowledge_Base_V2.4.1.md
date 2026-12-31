# Website_Lab V2.4.1

- Version: `Website_Lab_V2.4.1`
- Release date: 2026-12-31
- Previous release: `V2.4.0`
- Source: Local working tree on `main` based on `1dcbb59`
- Revision digest: `6b506ac29c7a758824930f6707018949eb98bde6498ca635bd130ca6a8e77057`

The first audit with [V2.4.0](2026-12-31_Knowledge_Base_V2.4.0.md) exposed a compatibility problem with dated follow-ups nested inside observation logs. The validator now checks the linked heading's own fields and recognizes an existing History row that explicitly identifies the workflow log. Conflicting declarations fail. A parent entry cannot borrow evidence from its follow-ups.

This patch preserves historical files and private state. The [maintenance review](../../.agents/skills/knowledge-maintenance/references/maintenance-review.md#local-boundaries-and-evidence) describes the accepted evidence. Project-specific findings remain for a separate repair.
