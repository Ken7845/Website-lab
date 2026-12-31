# Dutch Treat Restaurant Case Study

## Reference

This project is an unofficial concept redesign Demo for a local community restaurant. It uses Framer to build Desktop, Tablet and Phone web experiences.

The goal is to translate the familiar, authentic experience of visiting an accessible neighborhood diner into a clear website narrative while preserving the restaurant's everyday character. All factual content comes from restaurant screenshots, menus, the address, opening hours and public reviews in content-library. The site omits any brand history, phone number, reservation capability or awards that cannot be verified.

## Brand Direction

The brand direction is “warm, honest neighborhood diner”. It calls for warmth, directness and a sense of community while avoiding themed nostalgia or a level of polish that erodes authenticity.

The visual system uses a cream paper background, dark coffee brown for structure and text, and diner red for actions. Cream recalls old paper menus and breakfast counters. Dark coffee brown is softer than pure black. Red echoes traditional diner graphics while clearly marking CTAs. Vollkorn headings and Alegreya Sans body text combine an editorial feel with friendly, everyday readability.

## Design Principles Learned

1. A restaurant Hero should answer “What kind of place is this?” before setting the mood. An exterior view suits Dutch Treat better than a generic food photo because it immediately establishes a real location, a recognizable storefront and what to expect on arrival.
2. Authenticity still requires editing map screenshots. Contributor details, buttons and Google Maps UI weaken the brand presentation. Repair the image to remove those elements while keeping the building intact.
3. Home builds interest and provides entry points. Dedicated pages hold the complete material. Give the full menu a page of its own and make Gallery a separate space visitors can browse.
4. Match each CTA to the visitor's immediate intent. The Hero offers Get Directions and View Menu. The Menu entry leads clearly to the complete menu. Gallery ends with Plan Your Visit to turn interest in the photos into a trip to the restaurant.
5. Hover provides feedback. Buttons can shift color or scale slightly. Scaling Footer links inside a clipped container can cut off the text. Use opacity or color changes there.
6. Adapt the layout for each device. Tablet can retain a two-column menu and image grid. Phone needs a true single-column reading order for Menu, Gallery, Contact and Footer.

## Layout Structure

### Home

1. Navigation offers Menu, Gallery, Contact and Get Directions.
2. The Hero combines the actual restaurant exterior, brand proposition, short description and CTAs for directions and the menu.
3. Full Menu Entry describes the menu briefly and links to it without repeating the full menu.
4. Food and Atmosphere Preview uses a few food and interior photos to set expectations and lead into the full Gallery.
5. Reviews uses excerpts from public reviews as social proof.
6. Visit combines the address, opening hours, exterior image and a Google Maps action.
7. Final CTA offers Get Directions again.
8. Detailed Footer includes a restaurant summary, address, opening hours and site navigation.

Restaurant Introduction was ultimately removed because the Hero already introduced the place and brand through its exterior photograph and copy. A separate introduction would repeat information and slow the home page down.

### Menu

Dish names, categories and prices were extracted from two screenshots and reorganized into readable text cards. Desktop and Tablet arrange categories in two columns, and Phone uses one. Compared with displaying the source images directly, this makes the menu easier to read, improves support for assistive technology and preserves actual text sizes across screens.

### Gallery

Gallery mixes Food and Atmosphere photographs in a grid to convey the real experience. It uses three columns on Desktop, two on Tablet and a single column of fixed-height images on Phone. A red CTA section follows the image wall before the Footer, with the copy “Ready for breakfast?” and the button “Plan Your Visit”.

### Contact

Desktop and Tablet place the exterior photo and contact information in two columns. Phone shows the exterior above the address and opening hours. The map button is the primary action. The page introduces no unverified phone number or reservation capability.

## Typography

- Display / Hero uses Vollkorn at about 58–72px on Desktop, 44–52px on Tablet and 36–44px on Phone.
- Section Heading uses Vollkorn at about 48–62px on Desktop, stepping down on narrower screens.
- Body uses Alegreya Sans at about 17–20px with 1.45–1.65 line height.
- Labels use bold, uppercase Alegreya Sans at 13–14px with extra letter spacing, in red or light orange.
- Menu Items use serif category headings, sans serif items and prices, and tabular numbers for prices.

Make the size difference between headings and body text obvious while keeping body text large enough to read. Keep Hero Content compact so the building remains visible on Phone. Phone can hide the secondary description and retain the headline and CTA as the essential minimum.

Use a hierarchy of whitespace, with 72–112px of vertical space outside Sections, 18–40px gaps within content groups and a tighter 12–20px for buttons and labels. Vary the spacing to give the narrative a rhythm.

## Image Strategy

1. Sort assets into Exterior, Food, Atmosphere, Menu, Contact and Reviews first.
2. Select images using contact sheets with a longest edge of at most 1200px, JPEG quality around 50–60% and file size below 1 MB. Review only one sheet per round.
3. Use an AI-restored restaurant exterior for the Hero. Preserve the building, signage, perspective and light. Remove only the map UI and reconstruct the areas it obscured.
4. Favor actual food and interior photographs in Gallery. Avoid duplicates, blurry images and assets with screenshot UI.
5. Generate appropriately sized compressed versions before uploading to the web. Preserve the originals in content-library without overwriting them.
6. Use menu images solely as sources of facts. Typeset the final interface with real text.

## Components Worth Reusing

- Dark Navigation with a separate red primary CTA.
- A translucent dark coffee brown Hero Content panel with carefully controlled width, opacity and coverage on mobile.
- Full Menu Entry with a heading, brief description and single CTA linking a home page summary to the complete menu page.
- Typeset Menu Category Card with a serif category heading, sans serif items and tabular prices.
- Gallery Grid with three columns on Desktop, two on Tablet and one on Phone.
- Gallery-to-Visit CTA offering a context-appropriate action after browsing.
- Detailed Footer with three information groups covering the brand summary, address and opening hours, and page navigation.
- Hover rules allow primary buttons to change color and optionally scale very slightly. Footer and small text links may change color or opacity only, without scaling.

## Mistakes To Avoid

1. Keep the exterior Hero image when it best identifies the place. Avoid replacing it with a food photo.
2. Keep Hero Content from covering most of the subject image on Phone.
3. Never crop away the building, sign or important food details to hide map UI.
4. Keep the full menu and full Gallery off Home.
5. Avoid using menu photos directly as the final menu page.
6. After adding a CTA, verify its page, position in the sequence and inheritance on Tablet and Phone. Node existence alone is insufficient.
7. After building Desktop, verify Tablet/Phone independently. Framer cannot be assumed to produce usable layouts automatically.
8. Avoid scale-up Hover on Footer links. A clipped container will cut off the enlarged text.
9. Omit unverifiable phone numbers, reservations, brand stories and current prices from the website.
10. Avoid loading several original images or large screenshots into context at once. This greatly increases the risk of having to reconnect.
11. If a batch Framer operation returns no output, read back the page tree, sitemap, breakpoints and browser DOM before claiming success.
12. Never create duplicate pages to work around an unusual readback. First check whether the official route already exists.

## Future Improvements

- Have the restaurant verify menu prices, the address and opening hours manually before updating official content.
- If a verifiable phone number becomes available, add a Call button to Contact and Footer.
- Build a structured CMS for Menu to make categories and prices easier to maintain.
- Add category filters or a lightweight Lightbox to Gallery while keeping interactions simple.
- Extract Navigation and Footer into a shared Layout Template to reduce repeated maintenance across pages.
- Establish a project-level breakpoint checklist that requires Desktop, Tablet and Phone verification before delivering each new page.
- For lengthy image tasks, save a clear checkpoint with the Framer URL, official pages, asset paths, processed images and next step to reduce the cost of recovering after a reconnect.
