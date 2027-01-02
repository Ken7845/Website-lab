# Website_Lab V3.0.3

- Version: `Website_Lab_V3.0.3`
- Release date: 2027-01-02
- Previous release: `V3.0.2`
- Source: Local working tree on `main` based on `c3b253c`
- Revision digest: `32f0b962bc676046f553db9b101ffd9ff051ff3de14f6a50fc2e23f66d783fd7`

## Component Text Style breakpoint rule

Clarified [Framer/Basic/standards/website-baseline.md](../../Framer/Basic/standards/website-baseline.md#component-text-contract-across-three-devices), [Framer/Basic/standards/website-baseline.md](../../Framer/Basic/standards/website-baseline.md#3-style-system), and [.agents/skills/framer-components/SKILL.md](../../.agents/skills/framer-components/SKILL.md#preserve-behavior-and-editability) to document Framer's platform bug where responsive breakpoints on a `Text Style` do not switch inside Component Editor variants. Inside reusable components, text layers must detach/omit `Text Style` presets and set explicit font, weight, size, tracking, line height and color matching the project's Text Styles per device variant (`Desktop` / `Tablet` / `Phone`). Page text outside components continues using shared `Text Style` presets normally.

## Earlier uncommitted working-tree changes in this snapshot

This working-tree snapshot also retains the completed `V3.0.1` code component helper-text rule and the `V3.0.2` explicit Project / Canvas URL requirement in manifests.

See the [previous release](2027-01-02_Knowledge_Base_V3.0.2.md).
