# Framer Layer 命名规范

本规范用于 Framer 项目的 Layer Tree 命名。

目标：

- 保持 Framer 页面结构清晰
- 方便后续维护和修改
- 让 AI Agent 能理解页面结构
- 避免出现大量 Stack、Frame、Text 导致无法定位


---

# 核心原则

## Name format

Use Title Case with single spaces (`Abc Abc`) for stack, frame, and component display names in Framer. Capitalize the first letter of each word, as in `Gallery Grid`, `Hero Image`, and `Project Card`. For enabled targets, follow [Scroll Section naming](#scroll-section-naming).

## Scroll Section naming

Review the **Scroll Section** field as well as the layer name. Include anchors used only by [scroll effects or variants](https://www.framer.com/academy/lessons/scroll-animations). An ordinary content section needs no anchor unless a link or interaction uses it.

- **New targets.** Name the destination by its lasting purpose. Follow the project’s established convention. Otherwise use short lowercase words joined by hyphens, such as `selected-work`, `print-inquiries` or `gallery-start`. Keep the configured ID free of the leading `#` shown in links. Avoid defaults like `section-1`, breakpoint suffixes, layout positions and replaceable CMS titles.
- **Target frames.** For a frame with `scrollTargetEnabled`, match its layer name to the exact `elementId`, including case and punctuation. This is the exception to Title Case. For example, the link label can read **Selected Work**, the target frame and ID are both `selected-work`, and the URL fragment is `#selected-work`. An ordinary child can still be named `Gallery Grid`.
- **Responsive targets.** Use one stable ID for the same destination across breakpoints. Check each rendered layout for duplicate or missing targets, including local overrides and repeated instances. Distinguish separate points by role, such as `gallery-start` and `gallery-end`. Keep page targets in place when a component refers to them.
- **Existing targets.** Preserve the exact ID, even when it predates this convention. If only the frame label differs, check name-based dependencies and align the label to the ID during authorized cleanup. Flag unclear, duplicate or missing IDs for repair. Changing an existing ID requires explicit scope because saved links can break. Identify inbound links, component properties, scroll effects, variant triggers and code references before changing a target. Update affected references together and flag external links you cannot verify.
- **Verification.** Read back the saved frame name, ID and referencing links or effects at every relevant breakpoint. Report unresolved mismatches and their page paths separately from ordinary layer naming. If no targets exist, record that finding. Keep live interaction testing under the existing QA scope.

## Device and slot names

Use `Desktop`, `Tablet` and `Phone` for page and shared layout breakpoints, large Canvas examples and components with few similar variants. Keep useful qualifiers such as `Wide Phone` and `Phone Open`. Spell out device names in guide labels for these layouts.

Reserve `D`, `T` and `P` for components with many similar variants or a name that would otherwise be too long. Check the family on the Canvas, including widths, active instances and state transitions. Keep repeated sequences such as `D1`, `T1` and `P1` aligned across devices. Preserve distinct states such as `D00` and `D0`. A device-independent sequence may use `1`, `2`. Keep functional distinctions such as `Open`, `Folded`, `Loading` and `Error`. Leave gesture inheritance intact. Verify saved names and variant references separately.

For repeated image stacks, use the stable slot number from the image control or interaction target. In a static group without bindings, number siblings in their authored order starting at 1. Restart in each independent group. A replacement photo should still fit the name. Keep useful roles such as `Cover Image` or `Portrait` for distinct slots. Preserve scroll IDs and existing anchor names. Captions and alt text describe the actual content separately.

## Packaging review

An editor name should help a buyer find the next edit. The shortest unambiguous role wins. The longer names below illustrate isolated layers. Suffixes such as Stack, Row, Section or Frame are optional when the parent already supplies that information. A layout can change direction on a phone while keeping its purpose. These are Website_Lab conventions.

| Observed context | Better display name | Why |
|---|---|---|
| Stack of a series title, year and category | Series Details | The same name works when the row becomes a column. |
| Stack of previous and next actions inside Gallery | Controls | The parent already identifies the gallery. |
| Frame clipping a photograph while its content moves | Image Viewport | Identifies the crop boundary. The nested item can be Photograph. |
| Frame containing a clickable CMS result | Series Card | The component stays meaningful after an item changes. |
| Two adjacent images under Story | Opening Photograph and Closing Photograph | A buyer can locate either image by function. |
| Two unnamed columns under Work | Inspect bindings first | Use Featured and Archive only if the content really has those roles. A layout-only pair can use stable ordinal labels if needed. |

Example of a compact outline for an editorial template, independent of the site's HTML structure.

```text
Work
  Series Grid
    Series Card
      Image Viewport
        Cover Image
      Series Details
        Series Title
        Year
  Gallery
    Photograph
    Controls
      Previous
      Next
```

For packaging, verify three scopes separately before marking stack and frame naming complete.

- **Web pages.** Traverse each page and breakpoint. Check local stacks, frames and instance overrides. Include a separate [Scroll Section check](#scroll-section-naming) for every page, including CMS detail templates.
- **Design Pages.** Expand every board through its deepest nested stacks, including guide steps, illustration groups, demos and table rows. Use the task as the parent name. For example, `Cover Image → Screenshots → Image 1` shows three separate layers. Number image siblings in order within each group. Verify the saved tree for blank, generic or duplicate sibling names and punctuation in display names.
- **Components.** Enumerate every local component definition, including nested components and those absent from the current page. Inspect its internal stacks and frames across all variants, including hidden layers and device-specific overrides. An instance name on a page cannot prove the definition is organized. Keep external library and code internals outside a Canvas rename.

Apply the [device and slot rules](#device-and-slot-names) in all three scopes. Check that replacing any photo would leave its stack name accurate. Count shared source edits once. Read back every variant after the source edit. Explicit overrides may keep the old photo name even when they matched the primary before editing. Correct stale labels and preserve intentional differences. Flag inaccessible definitions as unverified. A page-only check cannot earn a package-wide naming Pass.

1. Read the section with its parent, siblings, active variants and breakpoints. Determine which names are inherited. A missing explicit name may display the component name in the editor. Review before classifying it as a defect.
2. Review the collapsed outline, then locate a buyer edit. Flag defaults, duplicate sibling labels, misleading names and old demo names. A CMS list may repeat one named definition. Do not rename generated rows individually.
3. Protect targets and bindings before batching edits. Apply the [Scroll Section rules](#scroll-section-naming) before editing any target. Check name-based code, selectors and variant switches. Keep paths, slugs, component controls, CMS fields, styles and accessibility labels outside a display-name repair.
4. During an audit report the owner path, proposed name, reason and protected dependencies. During authorized cleanup edit the owning definition or local override, then read back the changed path and dependencies. Recheck affected links and interactions. Update matching guide instructions. A second pass should require no more renames.

Compare [Framer's Tidy Up guidance](https://www.framer.com/skills/tidy-up) and [component library organization](https://www.framer.com/help/articles/best-practices-for-setting-up-a-component-library/). Asset folder conventions are separate from layer display names. Cleanup advice does not authorize deletion.

## 0. 简洁、清楚、有区分度

Layer 名称应使用“在当前父级语境中仍能准确定位”的最短表达。

- 优先 1–3 个清楚单词；只有真实职责需要时才增加 `Section`、`Row`、`Grid`、`Image` 等类型。
- 父级已经提供语境时，不重复祖先前缀。
- 同级 Layer 必须有区分度；不同父级允许复用 `Image`、`Copy`、`Content` 等短名称。
- 不把整条层级路径塞进一个名称，也不连续重复项目名、Section 名或内容类别。
- Use the [Scroll Section exception](#scroll-section-naming) for target frames.

推荐：

```text
Creation
├── Painting Continuum
│   ├── Doctrine of the Mean
│   │   ├── Image
│   │   └── Copy
│   └── Depth
│       ├── Image
│       └── Copy
└── Digital Form
    └── Website Covers
```

避免：

```text
Creation Section
└── Creation Painting Continuum Section
    └── Creation Painting Continuum Doctrine of the Mean Artwork Row
        ├── Creation Painting Continuum Doctrine of the Mean Artwork Image Frame
        └── Creation Painting Continuum Doctrine of the Mean Artwork Copy Stack
```

判断顺序：

1. 在同级中能否唯一识别。
2. 父级是否已经说明语境。
3. 删除重复前缀后是否仍然清楚。
4. 类型后缀是否真的帮助定位。

## 1. 禁止使用 Framer 默认名称

不要保留：

```
Stack
Stack 1
Stack 2

Frame
Frame 1

Text
Text 1

Rectangle
Group
Container
```

这些名称无法表达功能。


应该改成：

```
Hero Section

Product Grid

Footer Content

Navigation Bar
```


---

# 2. 命名原则

缺少父级语境时使用：

```
功能 + 类型
```

例如：

```
Hero Section

About Section

Product Card

Gallery Grid

Footer Section
```


不要使用：

```
Big Area

Top Part

Middle Content

Image Block
```


---

# 页面整体结构命名

每个页面建议保持：

```
Page

├── Navigation Bar

├── Hero Section

├── Content Sections

├── CTA Section

└── Footer Section
```


示例：

```
Home Page

├── Navigation Bar

├── Hero Section

├── Featured Works Section

├── About Section

├── Contact Section

└── Footer Section
```


---

# Section 命名规则

Use the topic by itself when it is clear. For a standalone section that benefits from an explicit type, use the following pattern.

```
内容主题 + Section
```


Examples:

```
Hero Section

About Section

Featured Products Section

Gallery Section

Testimonials Section

Visit Section

Contact Section

Footer Section
```


避免：

```
Section 1

Section 2

Content Section

New Section
```


---

# Stack 命名规则

Stack 表示布局结构。

不要：

```
Stack

Stack 1

Stack 2
```


根据用途命名。父级已说明主题时只保留当前层职责，不重复父级名称。


## 垂直布局 Stack

Examples:

```
Hero Content Stack

Text Content Stack

Product Information Stack

Footer Content Stack

Navigation Links Stack
```

在明确父级内可以简化：

```text
Hero
├── Content
└── Image

Footer
├── Navigation
└── Legal
```


## 水平布局 Stack

Examples:

```
Navigation Links Row

Social Links Row

Product Cards Row

Footer Columns Row
```


---

# Container 命名规则

Container 用于控制内容宽度。


不要：

```
Container
Container 1
```


使用：

```
Page Container

Hero Container

Content Container

Section Container

Footer Container
```


结构示例：

```
Hero Section

└── Hero Container

    ├── Hero Content Stack

    └── Hero Image Frame
```


---

# Frame 命名规则

Use an explicit Frame suffix only if it helps distinguish the layer from its contents. Common responsibilities include the following.

- 图片区域
- 卡片区域
- 背景区域
- UI 容器


格式：

```
用途 + Frame
```


Examples:


图片：

```
Hero Image Frame

Product Image Frame

Gallery Image Frame

Background Image Frame
```


卡片：

```
Product Card Frame

Review Card Frame
```


按钮：

```
CTA Button Frame

Primary Button Frame
```


---

# Text 命名规则

不要：

```
Text

Text 1

Heading

Paragraph
```


根据用途命名。


## 标题

```
Hero Heading

Section Heading

Card Heading

Footer Heading
```


## 正文

```
Hero Description

Section Description

Product Description

Body Text
```


## 小文字

```
Eyebrow Text

Caption Text

Label Text
```


---

# Button 命名规则

不要：

```
Button

Button 1
```


使用：

```
Primary CTA Button

Secondary CTA Button

Explore Button

View Project Button

Contact Button

Book Now Button
```


---

# Image 命名规则

Use [numbered slots](#device-and-slot-names) for interchangeable photos. For example, `Photo Strip → Image 1` stays accurate when a buyer replaces the photograph. Avoid naming a stack after a demo title, filename, subject or location. Use a role when a single image has a distinct purpose.

```
Hero Background Image

Product Image

Gallery Image

Portrait Image

Logo Image
```


---

# Card 命名规则

格式：

```
内容 + Card
```


Examples:

```
Product Card

Project Card

Review Card

Service Card

Blog Card
```


Card 内部结构：

```
Product Card

├── Product Image Frame

├── Product Content Stack

│   ├── Product Name

│   └── Product Description

└── CTA Button
```


---

# Grid 命名规则

Grid 用于重复内容。


Examples:

```
Product Grid

Project Grid

Gallery Grid

Review Grid

Card Grid
```


不要：

```
Grid 1

Grid 2
```


---

# Component 命名规则

Use the [name format](#name-format) for Framer component display names.

Examples

```text
Navigation Bar
Hero Section
Product Card
Gallery Grid
Footer Section
```


Variants：

```
Button / Primary

Button / Secondary

Hero / D1

Hero / T1

Hero / P1
```


---

# 推荐完整 Layer Tree 示例


```
Home Page


├── Navigation Bar


├── Hero Section
│
│   ├── Hero Container
│   │
│   ├── Hero Content Stack
│   │
│   │   ├── Eyebrow Text
│   │   ├── Hero Heading
│   │   ├── Hero Description
│   │   └── Primary CTA Button
│   │
│   └── Hero Image Frame


├── Featured Products Section
│
│   ├── Section Heading
│   │
│   └── Product Grid
│
│       ├── Product Card
│       │
│       ├── Product Card
│       │
│       └── Product Card


├── Gallery Section


├── Visit Section


└── Footer Section

    ├── Footer Content Stack

    ├── Social Links Row

    └── Copyright Text
```


---

# AI Agent 操作 Framer 时遵守

1. 创建新的 Layer 后立即命名。

2. 不允许留下默认名称：
```
Stack
Frame
Text
Container
```

3. 修改已有页面时保持已有命名结构。

4. 新增 Section 必须使用语义化名称。

5. 优先通过 Layer 名称理解页面结构，而不是通过视觉猜测。

6. 保持 Layer Tree 能同时被设计师和 AI Agent 理解。

7. 命名使用最短可区分表达，不重复祖先前缀。

8. Check [Scroll Section names and references](#scroll-section-naming) before and after a batch rename.


---

# 命名目标

优秀的 Framer Layer Tree 应该像网页结构说明：

```
Hero Section

└── Hero Content Stack

    ├── Hero Heading

    ├── Hero Description

    └── Primary CTA Button
```


而不是：

```
Stack

└── Stack

    ├── Text

    ├── Text

    └── Button
```


好的命名能够让未来的 AI Agent 更准确地定位、修改和扩展网站。
