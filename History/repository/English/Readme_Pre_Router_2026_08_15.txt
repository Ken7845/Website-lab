Historical translation of readme-pre-router-2026-08-15.md. The original is authoritative. Paths and instructions reflect the archived version.

# Website-lab

Website-lab is a website design and delivery system for AI agents that brings inspiration and files together in a single workflow.

The goal is for an agent to start from clear inputs and follow the same quality process for a Section, a Page or a complete website. The first delivery should already meet the Baseline, leaving only details for final Polish.

## System structure

```text
AGENTS.md
├── Repository-wide collaboration, authorization and reading routes
├── content-library/
│   ├── Project facts, brand, content, assets and PROJECT.md
│   └── project-manifest-template.md
├── inspiration/
│   └── Creative references organized by website type
├── skills/taste-skill/
│   └── Basic design quality and standards for avoiding generic templates
└── framer/basic/
    ├── standards/
    ├── patterns/
    └── workflows/
```

## Agent entry point

1. Read `AGENTS.md`.
2. Read the current project's `content-library/<project>/PROJECT.md`.
3. Follow `PROJECT.md` to read the brand, content, assets and Inspiration.
4. For Framer tasks, read `framer/basic/README.md` and load only the rules the task requires.
5. Follow `framer/basic/workflows/build-checklist.md` during implementation. Complete the fundamentals before final Polish.
6. Use `framer/basic/workflows/preflight-audit.md` for acceptance before reporting completion.

## Starting a new website — What you need to do

### 1. Create a project folder

```text
content-library/<project-name>/
```

Copy `content-library/project-manifest-template.md` to your project's `PROJECT.md`.

### 2. Provide the inputs only you can decide

- Website goals and target users.
- A page list or the content your business needs to communicate.
- The primary CTA, such as buying, booking, visiting, making contact or requesting a quote.
- Brand direction, including the feelings you like and dislike.
- Official facts, including the address, prices, opening hours, contact details, personnel and permissions.
- Official copy, images and available assets.
- Inspiration and your specific reactions to the references.
- Features you explicitly require and those you explicitly want to exclude.

Mark incomplete facts as `Missing`. Avoid guesses made just to fill gaps.

### 3. Confirm only choices that affect the direction

The agent will first summarize the following.

- Its understanding of the project goals.
- The sitemap and each page's purpose.
- The visual and design system direction.
- Key Framer Patterns.
- Missing / Blocked content.

You only need to confirm choices that would change the brand, information architecture or primary interactions. Authorized implementation, responsive work, SEO, Alt, links and QA can proceed without item-by-item confirmation.

## What the agent handles automatically

### Before the build

- Check whether `PROJECT.md` meets the Definition of Ready.
- Read the Brand Voice, Style Guide, content, assets and relevant Inspiration.
- Select the minimum necessary standards, Patterns and Workflows from Framer Basic.
- List the current Scope and explicit exclusions.

### During the build

- Establish the minimum Text Styles, Color Styles, Buttons, Navbar, Footer and Layout Template first.
- Complete each Section/Page across visuals, Styles, Components, Links, Headings, Alt, responsive behavior and Motion.
- Use Pattern Recipes directly for common needs to avoid trial and error.
- Batch similar changes to avoid many repetitive calls.
- Update the Build Status Matrix and Recovery State in `PROJECT.md`.

### Before completion

- Run a Preflight Audit on the current Scope.
- Check required behavior at 320, 390, 810, 1200 and 1440+.
- Exercise the key paths in Preview.
- Fix specific issues in batches and retest only affected paths.
- Report a specific result of Pass, Fix Required or Blocked. Avoid vague claims of near completion.

## Collaboration workflow

```text
You supply goals, facts, assets and aesthetic direction
→ The agent checks readiness and organizes a proposal
→ You confirm the major direction
→ The agent completes each part against the Baseline
→ The agent runs Preflight and Preview
→ You make the final subjective aesthetic review
→ Publication follows your confirmation
```

## One quality process for every scope

- A Section needs its Styles, Links, Alt, responsive behavior and Motion completed together.
- A Page also needs Metadata, H1/H2, Navbar/Footer paths and Preview.
- A full Website adds the global system, complete page matrix, performance, accessibility and delivery requirements.

The Baseline applies even when the task is small.

## Technical decisions you can leave to the agent

The agent handles the following by default under Website-lab rules.

- Text/Color Style structure.
- Component, Variant, Property and CMS decisions.
- Adaptation across Desktop, Tablet and Phone.
- Metadata, Heading, Alt and link conventions.
- Native patterns for Navbar, Overlay, Lightbox and Hover.
- Preflight, status records and recovery after a reconnect.

The agent only needs to ask again if these choices affect the brand, factual content, cost or primary experience.

## Definition of Done

A good-looking screenshot alone cannot establish completion. A finished website must meet all the following conditions.

- The visuals and brand direction work together.
- The content is accurate and conversion paths are clear.
- Text/Color Styles, Components and Variants are maintainable.
- Desktop, Tablet and Phone all work.
- Motion and interactions use appropriate native patterns.
- Metadata, Headings, Alt, Links and Accessibility are complete.
- Key interactions have been tested in Preview.

See `framer/basic/standards/website-baseline.md` for detailed criteria.

## Core principle

```text
Complete inputs
→ Fixed build order
→ Verified default patterns
→ Acceptance at the Section / Page / Website levels
→ Automated or structured Preflight
→ One Preview path
→ Delivery
```

The rules should reduce guesswork, repeated checks and rework while keeping the agent's reading load focused.

## Technology and tools

- Framer
- Codex
- GitHub
- ChatGPT
