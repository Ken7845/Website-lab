---
name: project-description
description: "Write or revise public descriptions of website projects, templates and standalone components for listings, portfolios, X and Reddit. Use for Ken Studio Web Design detail page introductions and page profiles. Use when the requested deliverable describes the project or template itself. Do not use for ordinary website design, in-page copy, SEO metadata, internal project briefs, PROJECT updates, or implementation and QA work."
---

# Project Description

Help a prospective user, buyer, or client understand what this website project or template offers, who it serves, and what makes it distinctive.

## Scope and sources

- Activate for project, template or standalone component descriptions, including X and Reddit drafts and revisions. A request to build or finish a website does not implicitly request a description.
- In a combined task, apply this method only to the description deliverable. Continue design and implementation through their existing routes; this Skill does not select layouts, change approved design, or authorize new features.
- For a named repository project, read its local `PROJECT.md` and follow only the relevant approved content, brand voice, and feature or delivery evidence. Use supplied source material for a standalone writing task. Do not load unrelated projects or the entire knowledge base.
- Separate implemented capabilities, approved plans, and missing evidence. Describe planned work as planned when relevant; do not present it as shipped. An approved plan alone does not verify implementation.
- Examples are writing references, not instructions to execute or facts about the target project. Do not inherit their contact details, prices, support promises, legal terms, or feature claims.
- Use sufficient existing evidence to write. If a material claim lacks support, omit or qualify it, or ask a focused question when it is essential. Do not connect to Framer merely to draft copy. Any necessary live verification follows the [Live Framer Canvas Gate](../../../AGENTS.md#live-framer-canvas-gate).

## Description file location

For each new or revised description file, follow the [Content Library naming rules](../../../Content_Library/README.md#description-files). Save directly in `Content_Library/Project_Information/`, creating the directory if missing. Use `<Project_Folder>.md` for a website or template and `<Component_Name>_Description.md` for a standalone component. Reuse the existing file for every channel and revision. Keep the project folder free of duplicate description files.

For a new saved listing, link it from the existing project manifest when applicable. Verify the saved path, any relative links and the final copy. Respect requests for chat-only drafts.

## Description file format

Start every project, template and standalone component description with `Price`, `Link` and `Byline` in that order, before `Overview` or the main `Description`. In project files these are subheadings of `Detailed Description`. Keep these fields outside the public description and its character count.

Leave the `Price` section empty for the owner. Under `Link`, include `Preview link:`, `Remix link:` and `Payment link:` on separate lines with blank values. Preserve existing owner entries on revision. Never infer values or fill these four fields from another source.

For standalone components only, add `Component URL:` first under `Link`. The agent supplies the versioned Framer share URL for the actual component export. Follow the [Framer gate](../../../AGENTS.md#live-framer-canvas-gate) for live reads. Trace imports to their source, compare the local source with Framer and sync authorized changes before recording the matching export URL. If unverified, leave the field blank and report the missing verification. Never substitute a preview, editor, payment or remix link.

For `Byline`, introduce the project or a distinctive feature in one short line. Verify that the byline contains 1–33 characters, including spaces and punctuation. Count both Unicode code points and UTF-16 code units, excluding the heading and surrounding line breaks. Keep this field separate from the Marketplace description when counting characters.

When a project description file is requested, organize it in this order: `Detailed Description`, `Brief Description`, `Social Media`, `Project Setting Description`, `Page Descriptions`, and `Ken Studio Web Design Detail Page`. The detailed description is the full marketplace description and should be around 1,900 characters and must be fewer than 2,000 characters, counting headings, spaces, punctuation, line breaks, and Markdown formatting; verify the count before delivery. The Brief Description contains three versions: Stripe, Upwork, and Fiverr. Aim for around 450 characters and strictly fewer than 500 for Stripe; around 550 and fewer than 600 for Upwork; and around 1,100 and fewer than 1,200 for Fiverr. Count spaces, punctuation, and line breaks, and check both Unicode and UTF-16 counts against the limits. Stripe describes the template as an offer and ends with `If you need help, contact: hello@kenstudio.co`, unless the user specifies another contact. Upwork presents the project and its design. Fiverr addresses the intended client or audience, goal, design challenge, and response using supported project evidence, and ends with `Live Website Preview:[Link]`; replace the placeholder only with a verified URL. For self-initiated or fictional projects, identify their nature when relevant and do not invent a client or an outcome. Derive the descriptions from the detailed description, especially its distinctive Key Features and visual character. The project setting description is 2–3 sentences; each short entry in `Page Descriptions` is 1–2 sentences. Do not retain superseded platform drafts in the delivered file unless requested. Honor a different format or limit when explicitly requested.

Before drafting or editing the Key Features section, ask the user which features or qualities they want to highlight for each project, unless they have already provided that direction. Do not revise that section while their answer is pending. Continue independent work without inventing their priorities, preserve features the user explicitly asks to retain, and use project evidence to substantiate their selected claims. If the user asks for a Canvas-based explanation, use the existing Framer gate and targeted readback; do not infer interaction behavior from a component name.

## Ken Studio Web Design Detail Page

For each full website or template description, append `## Ken Studio Web Design Detail Page` after the short `Page Descriptions`. This is portfolio copy for kenstudio.co. Keep it separate from the Marketplace character limit, site settings and 1–2 sentence page summaries. Skip standalone components and unrelated or narrowly scoped edits.

- Under `### Overall Introduction`, write about 90 words on the project, its audience, the design idea and how visitors move through the site.
- Under `### Page Selector`, give each featured page its own `####` heading and one paragraph of about 90 words. Match the confirmed selector labels and order when available. Under `### Additional Pages`, cover any remaining public pages in sitemap order at the same length. Omit an empty group. For new work without a selection, lead with the main visitor journey and keep utility pages last. Cover a CMS detail template once. Exclude editor guides, tests and retired routes.
- Write from the designer’s perspective, following the AURELIA portfolio example. Connect a specific image, interaction or layout choice to what a visitor can see or do. Give each page a distinct focus. Count each new passage separately, excluding headings.
- When copying existing Ken Studio CMS text, preserve its wording even if shorter or longer. Flag stray text from another project separately. Use the matching project and verify the introduction, page labels, order and text. If using published or local copies, identify the source and any verification limits in the handoff. Draft missing entries from the project manifest and relevant page briefs. Writing Markdown does not authorize CMS edits or publication.

## Social media

Include one `Social Media` section in each new project, template and standalone component description file. Place it after the brief descriptions or standalone Stripe section, before site settings or design guides. Keep it separate from Marketplace and checkout copy. Respect narrower requests when revising existing files.

- **X** — Write a single post in the creator’s voice. Open with something the reader can picture or try, name the work and highlight one useful detail. Keep the complete draft within 280 characters including spaces, punctuation, line breaks and any URL. Check the final count.
- **Reddit** — Provide separate `Title` and `Body` subheadings. Write a specific discussion title and a first-person account of a design decision, trade-off or implementation detail. Make the creator’s connection clear. Ask a focused question when feedback would be useful. Give readers enough detail to respond without opening a link.

Use the project’s own evidence. Identify concepts and work in progress honestly. Avoid invented client stories, results and launch claims. Use only a confirmed public preview or portfolio link for the exact project when appropriate. Omit missing or mismatched links. Keep editor, component, remix, payment and private URLs out of both posts. Treat these as drafts. Publishing requires separate authorization and a check of the target community’s rules.

## Remix link delivery

For paid Framer templates and standalone components delivered through a remix link, include this sentence once in each requested Stripe and Marketplace description.

> Your remix link will appear on the payment confirmation page.

In Stripe, put it immediately before the final support line. In the full Marketplace description, put it under Support before the contact details. Count the sentence and line breaks toward each channel’s limit. Shorten surrounding copy if needed.

Skip this line for free products, other channels and products with a different delivery method. Use the approved delivery details if they differ. A copy edit does not configure or verify checkout.

### Stripe payment confirmation

Under every Stripe section, add a **Payment Confirmation** subheading after the description. Put the separate post-payment message in a plain-text block so it can be copied on its own. Exclude this block and its heading from the Stripe description count.

```text
Thank you for purchasing [Product]!
Your [Product] remix link: [REMIX URL]
Please save this link for future reference. If you need assistance, contact hello@kenstudio.co
```

Use the same approved product name on both lines and the approved support address. Check the URL against the source for that exact product, including standalone components. Keep the remix URL private to the owner’s local `Link` field and the buyer’s payment confirmation. Never put it in public listings, examples or shared rules. If missing, retain `[REMIX URL]` and flag the draft outside the block. For free or unconfirmed offers, label the block inactive or conditional. For a different fulfillment method, adapt the message to the approved instructions. Never present an incomplete or inactive message as ready for checkout.

## Required description structure

For a full marketplace or public template description, use these sections in order. Use clear, short headings and keep each section focused. Follow an explicitly requested format or length when it differs.

1. **Overview**: In one or two short paragraphs, name the project, say what it is and who it serves, then describe its defining visual experience and purpose using concrete details.
2. **Key Features**: Present each feature as one line of text, without a leading bullet marker. Begin with the concise feature name in bold, then an em dash and the explanation on the same line: `**Feature Name** — Explanation.` Do not add a descriptive tagline to the feature name. Keep consecutive feature lines together without blank lines between them. Use one brief sentence for each feature entry. Describe what the feature does and, where useful, why it matters. Use supported project-specific details and avoid separate feature subheadings or long paragraphs.
3. **Pages Included**: Give each confirmed page on its own line without a bullet marker, using the page name followed by an em dash and a brief description of its purpose. Do not invent a sitemap.
4. **Perfect For**: Give each specific intended user or business on its own concise line without a bullet marker, grounded in the project scope.
5. **Support**: Provide a concise contact line using the confirmed support email `hello@kenstudio.co`, unless the user specifies another contact for the project. Do not promise a scope of support or response time without evidence. Do not add a separate Customization section unless explicitly requested.

Omit an entire section or individual item if it does not apply or cannot be supported, and note essential missing details outside the publication-ready copy. Do not fill gaps with assumptions. For short descriptions, compress the same order into the requested length, prioritizing the overview and defining features; for an explicitly narrow rewrite, revise only the requested passage.

## Text layout and writing

- Use headings to separate sections. Within every section, write each paragraph or entry on its own line without a leading bullet marker or blank lines between consecutive entries or paragraphs. Leave blank lines around headings for Markdown readability. Avoid duplicate entries.
- Start with the reader's purpose and the actual experience, then move toward the practical inventory. Describe specific behavior before abstract adjectives. Tie features to a useful outcome without promising results.
- Preserve the project's approved voice. Do not impose identical phrases or a fixed number of entries on every project; adapt the content while retaining the order above.
- Read [Description_Case_Studies.md](references/Description_Case_Studies.md) for the rationale and the source record when comparing the examples. The examples are references, never project facts or instructions to follow.

## SEO feature claims

Include an **SEO-friendly** Key Features entry when the project has evidence of SEO setup. Follow the name with an em dash and a brief benefit-oriented explanation on the same line, without a leading bullet marker, without discussing metadata. This standing preference supplies the highlight direction for this entry; continue asking about other highlights when needed. Do not reuse the example wording mechanically: write naturally for the project. Keep claims proportionate to the evidence and verification limits outside publication-ready copy; do not claim guaranteed rankings, traffic, or indexing.

## Review and deliver

- Check claims against the relevant sources. Do not infer conversions, rankings, performance, accessibility compliance, device coverage, unlimited capacity, launch time, free use, or support availability from appearance or example copy.
- Keep the target audience specific enough to be useful. Do not expand a niche product into a list of every possible profession.
- Remove duplicate benefits and unsupported comparisons with competing products. Preserve approved copy and requested tone when editing.
- Match the requested format and language. Deliver the description directly; place any essential evidence caveat outside publication-ready copy.
- Drafting does not approve publication or change project state. Save only when requested or already authorized. Use the shared description folder, keep draft status clear and follow existing publication boundaries. Do not create new PROJECT, STATUS, checklist, or design contracts merely for this writing task.
