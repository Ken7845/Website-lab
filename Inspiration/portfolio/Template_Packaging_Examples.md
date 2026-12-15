# Packaging references for Framer portfolios

Study dated 2026-12-13. These examples informed the [packaging workflow](../../Framer/Basic/workflows/Template_Packaging.md). They illustrate different choices. The workflow owns the decisions. Reference projects, screenshots and copy remain with their creators.

## Editor observations

Both user-provided projects were inspected read-only on main. The evidence covers page inventories, selected layer trees, guide text and one rendered example per project. It does not establish live SEO, accessibility or buyer outcomes.

| Reference | What was directly observable | Useful adaptation |
|---|---|---|
| DEX, Home and Design System | The About section splits its heading and content into named rows. The typography board puts a small specification and usage note beside a large specimen. Its sections also cover color, links, components, layout, motion and usage rules. | Give sibling roles distinct names. Use the actual text style for each sample so the guide can expose drift. Separate the text style from the HTML tag a page needs. |
| DEX, Getting Started and Customize with Agent | Numbered groups move from first edits to CMS media, sharing, shared components and launch. A separate board explains how to scope a request. The case study metadata points to dedicated title and description fields. | Keep one illustrated path from a CMS change to a visible result. Show the exact field used for sharing. Offer prompts next to the matching task. |
| Rec, Instructions and Assets | A CMS board pairs short directions with highlighted editor controls, a record and the resulting page. Assets holds icon and social artwork. The Basics board retained an unrelated template name. The Works tree repeats identical column labels. | Highlight only the control that matters. Check the guide for inherited branding and ambiguous siblings before delivery. Keep editable artwork separate from instructions. |
| Rec, project details | The title and description are bound to fields with different names from DEX. Several static pages use site defaults. | Resolve the current collection schema and effective page settings. Neither project's field names nor its metadata coverage are a universal preset. |

## Public examples with readable content

| Study | Evidence from the public page | Design decision it informs |
|---|---|---|
| [Basis design system](https://basis.framer.ai/documentation/design-system) | Headline samples combine a rendered phrase, font, size, leading and weight. Color entries pair modes. | A buyer should be able to compare display and body styles without opening each setting. Include modes only where implemented. |
| [People Work style guide](https://peoplework.framer.website/utility/style-guide) | A short index connects typography, palette, buttons and inputs. Control states are shown alongside the inventory. | Give a large board an index. For a photography site, show the gallery controls and their states in place of irrelevant form examples. |
| [Docks customization guide](https://dashdocs.framer.website/docs/customizing-this-template) | The guide starts with the site's structure, moves through navigation and CMS editing, and explains what a slug change does to a link. | Put a consequence beside the risky action. Explain how to change a series title while keeping its existing address. |
| [Pixco Swiper documentation](https://pixcodrops.com/articles/swiper-documentation/) | The theme switch depends on variant suffixes. The documentation identifies that dependency, describes individual controls and ends with launch checks. | Find name-based dependencies before a rename and put the specific warning beside the affected control. These suffixes are specific to Swiper. |
| [Framer Websites layer guide](https://framerwebsites.com/blog/framer-layers-panel-guide) and [Frameplate's template review](https://frameplate.co/blog/how-to-make-your-framer-template-ai-ready) | Both contrast generic layer labels with names that reveal the section or reusable role. The former demonstrates finding a layer through search. | Test the collapsed outline, then expand a section and locate the editable item by name. A generic structural noun rarely identifies a buyer task. |
| [Framer Labs case study](https://framerlabs.com/blog/agent-ready-framer-template) | The author maps new tasks to existing sections and tests with requests outside the supplied page set. | Include an example to reuse and the conditions under which it fits. Test the result on an unfamiliar page in a disposable remix. |
| [ForegroundWeb photography SEO](https://www.foregroundweb.com/image-seo/) | A gallery heading and a few relevant lines supply context around images. Captions and filenames serve different purposes. | Keep the story tied to the gallery. Use the [W3C decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/) to decide whether an image needs its own description. |

## Marketplace comparisons

These are public listings and advertised capabilities. The underlying remixes and skill execution were not inspected. Use them to compare the scope a buyer sees in the listing.

| Template | Observed offer | When to borrow the idea |
|---|---|---|
| [Sift by Framer](https://www.framer.com/marketplace/templates/sift/) | One design-system skill with examples of entirely new page requests. | Start with one well-tested extension task when the site is small. |
| [Ilse Moreau](https://www.framer.com/marketplace/templates/ilse-moreau/) | A focused photography set covering design, adding series and changing identity. | Prefer a small set when photographers mostly add work and personalize the site. |
| [Set to Shelf](https://www.framer.com/marketplace/templates/set-to-shelf/) | Separate orientation, guide and design system material. Adding a project and reordering its shots have separate commands. | Distinguish a new series from editing the sequence of an existing one. The latter should preserve the slug and story. |
| [Noa Lindh](https://www.framer.com/marketplace/templates/noa-lindh/) | The listing separates replacing photographs, editing effects, SEO and launch checks. | For interactive photographs, explain how to swap the source without changing the motion settings. |
| [Lou gallery](https://www.framer.com/marketplace/templates/lou-gallery/) | Separate workflows for works, series, guidance and launch. The listing explains why the editor preview differs from the moving gallery. | Describe any verified Canvas versus Preview difference so buyers know where to test an effect. |

Public style guides demonstrate presentation. For a private buyer handoff, use [Framer Design Pages](https://www.framer.com/help/articles/how-to-use-pages/). The [official Agent Template instructions](https://www.framer.com/help/articles/how-to-create-an-agent-template/) govern that specific listing type. Refresh platform rules before release.
