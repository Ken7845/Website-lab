# Advanced Framer Component — Scroll Reveal Text

> **Status** — Project-derived reference.\
> **Provenance** — Submit Roofing `ScrollRevealText.tsx`, the `/reveal-text-test` Desktop instance, official Framer Agent live source / instance readback and strict typecheck, 2026-08-26.\
> **Verification scope** — The source and a single Desktop test instance were verified. Tablet, Phone, the visual effect during real scrolling and the keyboard/screen reader experience **remain unverified**. These parameters apply to this example only.

## When to use it and when to avoid it

Use this effect for a passage of display copy that reads clearly on its own and transitions character by character from a low-contrast color to its final color on scroll. Examples include a brand statement, section opener or short explanation.

Avoid it for critical action copy, navigation, form labels, long articles that require predictable word-by-word reading, frequently updated CMS body copy or Marketplace products that prohibit Custom Code. The effect is an enhancement only. Static rendering and reduced motion must show the final color immediately.

## Verified component responsibilities

| Layer | Responsibility | Evidence |
|---|---|---|
| `ScrollRevealText.tsx` code component | Text splitting, scroll progress, per-character color interpolation, static / reduced-motion fallback and editing controls | Live source readback on 2026-08-26 and strict typecheck with 0 diagnostics |
| Root `<p>` | Scroll target, accessible name, paragraph width, wrapping and alignment | Source shows `ref`, `aria-label`, `width: 100%` and flex-wrap |
| `Character` motion span | Interpolates each character's color and uses `aria-hidden` to avoid repeated character-by-character announcements | Source readback |
| Page instance | Copy, font family, weight, size, colors, scroll range and available width | `/reveal-text-test` Desktop instance |
| Test page | Isolated verification outside Home and Marketplace buyer-facing scope | Live page-tree readback |

## Exact implementation contract

```text
ScrollRevealText
├── Root p (width 100%, display flex, flex-wrap)
│   └── Character × text.length
│       └── motion.span (color: inactive → active)
├── useScroll target: Root p
├── useTransform per character
└── static renderer / reduced motion → activeColor
```

The code component declares `@framerSupportedLayoutWidth any-prefer-fixed` and `@framerSupportedLayoutHeight auto`. It splits the text with `Array.from(text)`. For a character count `N` of at least 1, character `i` transitions over `i / N → (i + 1) / N`. This completes each character in reading order without fading in the whole paragraph at once.

Two percentage controls directly determine the scroll offset.

```text
["start " + startOffset / 100, "start " + endOffset / 100]
```

This is the exact implementation recorded for Submit Roofing. It offers no general guidance on Framer Motion offset syntax. Test actual scrolling on the new page before reuse.

## Verified source

The following is the complete source read from Submit Roofing `ScrollRevealText.tsx` on 2026-08-26. Strict typecheck returned 0 diagnostics. New projects can start from this file. Complete the responsive, Preview, performance and accessibility checks in this document before treating it as a finished Marketplace product.

```tsx
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"
import {
    motion,
    useReducedMotion,
    useScroll,
    useTransform,
    type MotionValue,
} from "framer-motion"
import { useRef, type CSSProperties } from "react"

interface ScrollRevealTextProps {
    text: string
    inactiveColor: string
    activeColor: string
    fontFamily: "Inter" | "Big Shoulders"
    fontSize: number
    fontWeight: "400" | "500" | "600" | "700" | "800"
    lineHeight: number
    letterSpacing: number
    align: "left" | "center" | "right"
    startOffset: number
    endOffset: number
    style?: CSSProperties
}

interface CharacterProps {
    char: string
    progress: MotionValue<number>
    start: number
    end: number
    inactiveColor: string
    activeColor: string
    staticRenderer: boolean
    reducedMotion: boolean | null
}

function Character({
    char,
    progress,
    start,
    end,
    inactiveColor,
    activeColor,
    staticRenderer,
    reducedMotion,
}: CharacterProps) {
    const color = useTransform(
        progress,
        [start, end],
        [inactiveColor, activeColor]
    )
    return (
        <motion.span
            aria-hidden="true"
            style={{
                color: staticRenderer || reducedMotion ? activeColor : color,
            }}
        >
            {char}
        </motion.span>
    )
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function ScrollRevealText(props: ScrollRevealTextProps) {
    const {
        text = "Clear communication starts with every detail.",
        inactiveColor = "#6C767D",
        activeColor = "#F5F6F5",
        fontFamily = "Inter",
        fontSize = 48,
        fontWeight = "600",
        lineHeight = 1.12,
        letterSpacing = -0.02,
        align = "left",
        startOffset = 72,
        endOffset = 22,
        style,
    } = props
    const ref = useRef<HTMLParagraphElement>(null)
    const staticRenderer = useIsStaticRenderer()
    const reducedMotion = useReducedMotion()
    const offset: any = [
        "start " + startOffset / 100,
        "start " + endOffset / 100,
    ]
    const { scrollYProgress } = useScroll({ target: ref, offset })
    const characters = Array.from(text)
    const denominator = Math.max(characters.length, 1)
    const justifyContent =
        align === "left"
            ? "flex-start"
            : align === "right"
              ? "flex-end"
              : "center"

    return (
        <p
            ref={ref}
            aria-label={text}
            style={{
                margin: 0,
                width: "100%",
                display: "flex",
                flexWrap: "wrap",
                justifyContent,
                fontFamily,
                fontSize: fontSize + "px",
                fontWeight,
                lineHeight,
                letterSpacing: letterSpacing + "em",
                ...style,
            }}
        >
            {characters.map((char, index) => (
                <Character
                    key={index}
                    char={char === " " ? "\u00A0" : char}
                    progress={scrollYProgress}
                    start={index / denominator}
                    end={(index + 1) / denominator}
                    inactiveColor={inactiveColor}
                    activeColor={activeColor}
                    staticRenderer={staticRenderer}
                    reducedMotion={reducedMotion}
                />
            ))}
        </p>
    )
}

addPropertyControls(ScrollRevealText, {
    text: {
        type: ControlType.String,
        title: "Text",
        defaultValue: "Clear communication starts with every detail.",
        displayTextArea: true,
    },
    fontFamily: {
        type: ControlType.Enum,
        title: "Font",
        options: ["Inter", "Big Shoulders"],
        defaultValue: "Inter",
    },
    fontSize: {
        type: ControlType.Number,
        title: "Size",
        defaultValue: 48,
        min: 12,
        max: 144,
        unit: "px",
    },
    fontWeight: {
        type: ControlType.Enum,
        title: "Weight",
        options: ["400", "500", "600", "700", "800"],
        defaultValue: "600",
    },
    lineHeight: {
        type: ControlType.Number,
        title: "Line Height",
        defaultValue: 1.12,
        min: 0.8,
        max: 2,
        step: 0.01,
    },
    letterSpacing: {
        type: ControlType.Number,
        title: "Tracking",
        defaultValue: -0.02,
        min: -0.1,
        max: 0.2,
        step: 0.01,
        unit: "em",
    },
    align: {
        type: ControlType.Enum,
        title: "Align",
        options: ["left", "center", "right"],
        optionTitles: ["Left", "Center", "Right"],
        defaultValue: "left",
        displaySegmentedControl: true,
    },
    inactiveColor: {
        type: ControlType.Color,
        title: "Before",
        defaultValue: "#6C767D",
    },
    activeColor: {
        type: ControlType.Color,
        title: "After",
        defaultValue: "#F5F6F5",
    },
    startOffset: {
        type: ControlType.Number,
        title: "Start",
        defaultValue: 72,
        min: 0,
        max: 100,
        unit: "%",
    },
    endOffset: {
        type: ControlType.Number,
        title: "Finish",
        defaultValue: 22,
        min: 0,
        max: 100,
        unit: "%",
    },
})
```

## Editable Properties

| Property | Current default | Range / purpose |
|---|---:|---|
| Text | `Clear communication starts with every detail.` | Multiline String, processed character by character for output |
| Font | `Inter` | `Inter` or `Big Shoulders` |
| Size | `48px` | 12–144px |
| Weight | `600` | 400 / 500 / 600 / 700 / 800 |
| Line Height | `1.12` | 0.8–2 |
| Tracking | `-0.02em` | -0.1–0.2em |
| Align | Left | Left / Center / Right, controlling flex alignment |
| Before | `#6C767D` | Color of characters before completion |
| After | `#F5F6F5` | Color of completed characters, also used for static and reduced-motion fallback |
| Start | `72%` | Starting position of the scroll target |
| Finish | `22%` | Ending position of the scroll target |

### Verified instance

The sole Desktop instance on `/reveal-text-test` uses Fill for available width, text size `64px`, weight `700`, line height `1.08`, Tracking `-0.04em`, Left alignment, Before `#6C767D`, After `#F5F6F5`, Start `78%` and Finish `22%`. The test page uses a dark blue surface and a content container with maximum width `900px`, padding `96px 64px` and height `1628px`.

Framer instance readback uses keys such as `$control__font`, `$control__size`, `$control__weight`, `$control__tracking`, `$control__before`, `$control__after`, `$control__start` and `$control__finish`. These differ in places from the source Props names. Read back the controls panel before reusing or renaming controls. Never infer Instance property keys from the source alone.

## Responsive layout and accessibility limits

- The component root allows wrapping and uses Fill width. Narrow-screen behavior with large text remains unverified.
- There are currently no Tablet or Phone instances and no replacement stress tests for text length, width or different languages. Each new project must independently set font size, line height, tracking, wrapping, Start / Finish and retest at 320 / 390 / 810 / 1200 / 1440+.
- The root `<p>` supplies an `aria-label` for the whole paragraph. All character spans use `aria-hidden`. Preserve this combination to avoid character-by-character announcements by assistive technology.
- The static renderer and `useReducedMotion()` both output the After color. Never put visible content, a CTA or unique information exclusively in the pre-scroll Before color.
- Review the contrast of Before / After against each new background separately. The component cannot guarantee compliance for any color combination.

## Implementation and replacement order

1. Confirm that this copy is not the sole source of critical information and that the effect complies with the project's Custom Code / Marketplace scope.
2. Reuse or copy this implementation in Framer Code Components. Preserve the default export, layout annotations, typed props and `framer-motion` imports.
3. Place one instance in an isolated test Section first. Set copy, font, colors, Start / Finish and Fill width.
4. Check the static canvas, reduced motion and actual scrolling separately before placing it on the target page. Keep the production Home heading in place during these initial tests.
5. Set typography and scroll ranges separately on Desktop, Tablet and Phone instances. If the body becomes very long or multilingual, switch to ordinary Rich Text or reveal larger sections at a time.
6. If the test page enters Marketplace scope, complete its Metadata, navigation access and editing instructions. Otherwise, obtain confirmation before removing the test page and any unused code files before publication.

## Verification matrix

| Check | Existing evidence | Required for a new project |
|---|---|---|
| Source / export / typecheck | Default export `ScrollRevealText`, 0 diagnostics | Rerun typecheck after code changes. |
| Static / reduced motion | Source explicitly outputs the After color | Check once on Canvas and once in an actual reduced-motion environment. |
| Desktop geometry | One 1200px test page instance | Verify text and container width on the target page. |
| Tablet / Phone | None | Check wrapping, type size and scroll pacing at 810 / 390 / 320px. |
| Scroll behavior | Structure read back, visuals unverified | Scroll from Start to Finish in a real test. |
| Accessibility | Semantics and `aria` structure read back | Spot-check contrast, keyboard reading and screen reader output. |

## Failure modes and repairs

| Symptom | Cause | Repair |
|---|---|---|
| Scrolling stutters on long text | Each character creates a motion span and transform | Shorten the copy or reveal by word or section. Avoid using it on long CMS articles. |
| Emoji / combined characters look unnatural | `Array.from` operates on code points, which can differ from the grapheme clusters users perceive | Avoid emoji / complex combined text. If support is required, switch to grapheme segmentation and retest. |
| Poor line breaks on narrow screens | The root wraps, but the instance still determines font size and Tracking | Reduce Phone type size or adjust Tracking independently, or use ordinary text. |
| The static canvas already looks complete | The static renderer deliberately uses the After color immediately | Judge the scroll animation in Preview. The static state supplies no interaction evidence. |
| The color transition is unreadable | Before has insufficient contrast with the background | Increase Before contrast or restrict the effect to noncritical information. |
| Writes to instance controls have no effect | Framer control keys differ from source Props names | Read back the current controls / instance first each time. Never guess `$control__*` names. |

## Remaining uncertainties

This was a Submit Roofing development test. It has no approval as a Home experience, and visual and interaction Preview checks remain incomplete. Retain it as an Advanced Design **Reference** for selective use by projects that need a character-by-character color reveal on scroll. Require cross-device, performance, accessibility and real-page verification before promoting it to Canonical.
