# Website_Lab V2.3.0

- Version: `Website_Lab_V2.3.0`
- Release date: 2026-12-15
- Source: Local changes on `main` based on `2795216`
- Previous release: V2.2.3, recorded in `b994ce1` on 2026-10-15

## What changed

- [Framer MCP recovery](../../Framer/Basic/workflows/Framer_MCP_Recovery.md) gives older chats a way to resume through the official hosted MCP when native tools are missing. The agent checks the project, branch and target before continuing. Interrupted changes require a fresh read before any retry.
- [Template packaging](../../Framer/Basic/workflows/Template_Packaging.md) separates agent preparation from owner testing and publishing. It covers SEO, alt text, spelling, nested component naming, library organization and current project records.
- [Template guides](../../Framer/Basic/workflows/Template_Guides.md) use the template’s own visual style and live component examples across five Design System boards.
- [Project descriptions](../../.agents/skills/project-description/SKILL.md) cover project and component listings, owner-managed prices and links, short bylines, Stripe confirmations and separate X and Reddit drafts.
- The maintenance suite checks the MCP recovery route, project and branch mismatches, interrupted calls and mixed-case file references.

## Compatibility and verification

The V2.2.3 English writing policy and local-only project boundary remain in effect. The validation configuration retains schema version 1. Earlier [V2.2.2 notes](../../history/repository/2026-10-13-knowledge-base-v2.2.2.md) remain available.

The recovery client discovered nine Framer tools through Codex without opening a project. This verified tool availability only. Live project access still requires the [Canvas gate](../../AGENTS.md#live-framer-canvas-gate).

This version records the local knowledge base. No Git tag, remote release or Framer publication was created.
