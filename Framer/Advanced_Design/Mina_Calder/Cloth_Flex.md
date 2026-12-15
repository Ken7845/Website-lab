# Cloth Flex

[Component source](Cloth_Flex.tsx) · [Mina Calder lab](https://framer.com/projects/Mina-Calder--6on0GkkislGVsZXoaBpt-18BYI?node=gSqhhhrcr&view=preview)

Source synced on 2026-12-15 from `ClothFlex.tsx` on Mina Calder’s main branch. The standalone Cloth Flex project imports the same version. Use it for a photograph that bends near the viewport edge, responds to a pointer, or lifts into a lightbox. Use a standard image when a static photograph is enough. The component contains no sample photographs.

The current source resolves Framer image references, displays the editor image before the stack width is known and retries the original image if a responsive candidate fails. Advanced Settings includes the Ken Studio credit.

## Set up

1. In Framer, open the existing `ClothFlex.tsx` or create that file in a different project. Paste the [source](Cloth_Flex.tsx) and save. Keep the default export and property keys when updating an existing project. It imports React and Framer. Smooth scrolling is optional.
2. Insert **Cloth Flex** in a stack. Choose an image with alt text or bind the Image property to a CMS image field. Use Fill width and Fit height for the original proportions. For a fixed crop, constrain both dimensions and select Cover. Use Contain to show the complete photograph within the available space.
3. Leave **Lightbox** off for an ordinary link. Turn it on for enlargement. The lightbox takes priority over Link. Avoid nesting it inside another button or link.
4. To change either padding, open **Advanced Settings** and choose **Lightbox** under **Category**. **Appear Effect** is a separate switch and defaults to off.
5. Turn on **Advanced Settings** and choose a **Category**. Switching categories keeps your values. You can set up the appearance and lightbox options before enabling their effects.
6. Check interactions in Preview. The editor canvas shows the static image.

| Category | Controls |
|---|---|
| Image & Mobile | Enable on Mobile, Object Fit, Fit Image and Border Radius |
| Scroll | Bend strength, direction, activation range, velocity sensitivity, curvature, perspective, damping and flatten time |
| Hover & Press | Hover strength, poke strength, edge flex, deformation radius, stiffness and damping |
| Appear | Delay, stiffness, damping and mass |
| Lightbox | Lightbox Padding, Phone Padding, Lightbox Flex, Lightbox Background and Lightbox Effect |

| Lightbox control | Default |
|---|---|
| Lightbox Flex | 70% |
| Lightbox Padding | 80 px per side at 810 px and wider |
| Phone Padding | 20 px per side below 810 px |
| Lightbox Background | Black (#000000) at 70% opacity |
| Lightbox Effect | Spring with stiffness 120, damping 20 and mass 0.5 |

These values belong to this version. Existing instance overrides take precedence.

## Layout and motion

The stack controls the instance size. The component renders a measured layout box, a photo surface, a responsive image and a canvas host. With Lightbox enabled, the surface is a button. Activating it opens a modal dialog with a backdrop, a photo and a WebGL canvas inside a viewport-sized layer, plus a transparent close button. No page variants or additional overlays are required.

The opening spring drives a 16 × 14 cloth grid. Smoothing and subdivision produce a 64 × 56 render grid. The pickup follows the click. The full photo fits inside the padded viewport. While the canvas animates, the lightbox decodes the current photo and prepares the larger responsive image separately. The final flat frame stays visible for a paint over the ready photo. If the larger source fails, the original remains available.

Click anywhere or press Escape to return. The transparent close button receives focus when the lightbox opens. Keyboard activation and Tab show a white inset outline. Pointer activation suppresses the browser’s full-screen focus ring.

Dismissal releases the dialog immediately. The visible layer ignores pointer input while returning. Each frame reads the source rectangle after smooth scrolling or in the native frame queue. A critically damped spring brings the center back first. The edges relax as the photo reaches its original position. A complete return takes 250–330 ms depending on stiffness and mass, about 303 ms with the defaults. Damping in Lightbox Effect controls the opening. When you dismiss the photo early in the opening, it travels a shorter distance and returns sooner. Preserve the final opacity restoration and listener cleanup when adapting the source.

## Check a replacement

- **Desktop and tablet** — test a landscape and a portrait photo, click near an edge, then scroll during dismissal. If the photo lands at its old location, check that the source rectangle is sampled every return frame.
- **Phone** — test tap and swipe. The padding is capped at 35% of the shorter viewport side. At 390 px wide, 20 px per side leaves 350 px for the image. The lightbox switches padding automatically when the viewport crosses 810 px, including while open. The mobile effects switch applies at 767 px and below.
- **Fallbacks** — reduced motion skips the animation. If WebGL is unavailable or mobile effects are off on a narrow screen, the image can still open and close without the mesh. Verify keyboard focus returns, including when closing midway.

## Verified example

On 2026-12-12, the lab's **Lightbox Demo** used a night carousel photo, 70% width, 440 px maximum width, Fit height and Lightbox on. Framer readback matched the source without diagnostics. Preview confirmed dismissal by click and Escape, focus return and scrolling during the return. At a measured 664 px viewport width, the lightbox photo was 624 px wide with 20 px on either side. Local simulations covered 102 motion cases including scrolling, resizing, interrupted openings, spring variations and fallbacks. Another 48 checks covered control visibility. Physical touch devices and production frame rates remain unverified.
