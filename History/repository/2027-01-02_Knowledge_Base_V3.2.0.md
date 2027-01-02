# Website_Lab V3.2.0

- Version: `Website_Lab_V3.2.0`
- Release date: 2027-01-02
- Previous release: `V3.1.0`
- Source: Local working tree on `main` based on `c3b253c`
- Revision digest: `91a87f0b33706bb098b8b7a2f9aa66782fd37ae19bae586a9b4c6924a2695f22`

## Expand template packaging naming coverage

Updated [Framer/Basic/standards/layer-naming.md](../../Framer/Basic/standards/layer-naming.md#styles-cms-and-variable-naming), [Framer/Basic/workflows/Template_Packaging.md](../../Framer/Basic/workflows/Template_Packaging.md#agent-responsibilities), [Framer/checklist.md](../../Framer/checklist.md#16-marketplace-template), [Framer/Basic/README.md](../../Framer/Basic/README.md#standards-by-responsibility), and [.knowledge-validation.json](../../.knowledge-validation.json) so template packaging naming audits and authorized renames cover eight explicit scopes rather than only Canvas/component stacks and frames:

- Web pages (Canvas stacks and frames)
- Design Pages (nested guide stacks and numbered screenshot slots)
- Local components (internal stacks, frames and variants)
- Scroll Sections (`scrollTargetEnabled` frame names and `elementId` targets)
- Text Styles (role/hierarchy names inside `Text`, preserving bindings and HTML semantics)
- Color Styles (semantic or approved brand-token names inside `Color`, preserving Light/Dark pairs and bindings)
- CMS collections, fields and items (clear domain/slot labels and realistic buyer-ready item titles/slugs, preserving bindings, SEO variables and published slugs unless explicitly authorized)
- Component variables (clear Title Case native Variables and React `addPropertyControls` titles, flagging defaults/duplicates/abbreviations while preserving React prop keys and instance overrides)

## Earlier uncommitted working-tree changes in this snapshot

This working-tree snapshot also retains the completed `V3.0.1` code component helper-text rule, the `V3.0.2` explicit Project / Canvas URL requirement in manifests, the `V3.0.3` component Text Style breakpoint contract, and the `V3.1.0` `PAGE_PLAN.md` separation.

See the [previous release](2027-01-02_Knowledge_Base_V3.1.0.md).
