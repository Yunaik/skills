---
name: mascot-design
description: Use when designing, drawing, redesigning or animating a mascot, brand character, app pet, sticker set or character states for an app, site or product, including when a mascot came out generic ("cute blob", "not cool", "looks like clip art") and needs a stronger concept.
license: MIT
---

# Mascot design

A mascot is a character with a job in the product. The look follows from the job, and it must stay one recognisable character across dozens of poses.

**Core principle:** decide the job, the archetype and the *tell* (the one feature that changes with app state) before drawing anything. Then freeze proportions, line weight and palette, so that dozens of variants still read as one mascot.

## Files in this skill

- `references/gallery.html` (animated) and `references/gallery.jpg` (a screenshot to view if you cannot open a browser): look at it first. One reference character for each archetype, animated, with its rules and spec.
- `references/archetypes.md`: the five archetypes (A–E), when to pick each, and their exact rules.
- `references/motion.md`: the motion targets, the motion spec table, the move vocabulary and the rig rules.
- `rig/rigs.mjs`: five parts-based SVG rigs (Pidge, Sprig, Pebbles, Stomp, the gang) on a 200 × 200 canvas. Copy the nearest one as the start of a new mascot.
- `rig/build-gallery.mjs`: the preview page generator. Copy its CSS keyframes and page layout for a new mascot's preview.
- `rig/checks.mjs`: the automatic checks. Run `node rig/checks.mjs <folder>` on a delivery folder of SVG and HTML files.

## What a mascot delivery contains, in order

Make each part, render it, and look at the render before starting the next.

1. **Brief** (`brief.md`):
   - the job in the product, in one sentence ("shows today's screen time without shaming");
   - three personality words and one anti-word ("chaotic, warm, cheeky; never cute-baby");
   - the archetype from the table below and why;
   - the tell, and the app value that drives it;
   - three to five ideas that were rejected, with the reason for each.
   If the user gave none of this, ask about the job and the personality in one question before drawing.
2. **Silhouettes:** three or more candidate bodies, rendered as solid black at 24 px and at 200 px. Keep only the ones you can tell apart at 24 px.
3. **Rig and tokens:** a rig file with named part groups (`bodyg`, `head`, `eyes`, `mouth`, limbs, `prop`), and the palette, line widths and proportions as data at the top of the file. Draw limbs to the same line system as the body: an outlined tube or a stroke of the outline colour at the archetype's limb width. Never a hairline.
4. **Expression sheet:** at least eight faces on the hero pose.
5. **State map:** a table of app state → pose → animation, covering at least idle, working, success, error or low, offline or asleep, and empty.
6. **Situation set:** one pose per screen that needs one (onboarding, empty state, streak or reward, widget, app icon). Each pose has at most one prop. Keep words out of the art: labels, numbers and slogans go in the UI layer.
7. **Motion:** the motion spec table from `references/motion.md`, and a preview HTML page where every loop actually runs, with a reduced-motion still frame.
8. **Look and check:** render every file to PNG, view it, and run the checks below. Only then show the user.

## Picking the archetype

| | Archetype | Pick it when | Reference in the rigs |
|---|---|---|---|
| A | Animal with a tell | the product fights a habit; the joke is on the animal, not the user | Pidge, pigeon with pinned pupils |
| B | Object with a decay scale | one number goes up and down and the user should want to protect it | Sprig, sprout that wilts |
| C | Family where the face does the talking | many features or categories each need a character | the Pebbles |
| D | Abstract business object as a character | B2B, or a serious subject that is hard to picture | Stomp, a rubber stamp |
| E | Rubber-hose sticker gang | a creative or playful brand that needs lots of stickers | Tape, Cone and Dice |

The literal object of the domain (a shoe for running, a coin for money) is usually the weakest idea. Write it down as the baseline, then look for the archetype's angle: the animal whose nature is the problem, the thing that can visibly decay, the tool of the trade with a face area.

## Checks before showing

| Check | Pass when |
|---|---|
| One character | proportions, outline width and palette are identical in every pose (diff the token values, not your memory) |
| Line system | the rig's `lines` token names its stroke widths (outline, limb and detail; archetype C has no outline, E adds its sticker border), the rig draws every stroke from that token, and limbs match the body's line. Check with `node rig/checks.mjs <folder> --widths <the token's widths>` |
| Palette | 3 to 6 hues plus ink; each hue's shade and tonal line count as that hue; no gradients, glow or drop shadows (one flat ground shadow is fine) |
| Joints | in the most extreme pose (bent, squashed, arms up), parts still meet: no gaps, and no corners poking through |
| Tell | the state change still reads at 48 px |
| Silhouette | the hero pose is recognisable as a solid black shape at 24 px |
| No baked text | no words or numbers inside the character art |
| Motion | each loop file is 3 to 7 s (a short move such as a 0.3 s bounce repeats inside it); one-shots 0.4 to 1.2 s; every animation has a reduced-motion still |
| Motion seen | you have viewed a frame strip of every animation (`references/motion.md`, "Checking motion") |
| Original | not a copy or near-copy of an existing brand's character, signature feature or palette |
| Rendered | you have viewed a PNG of every file you deliver |
| Automatic | `node rig/checks.mjs <folder>` reports no text, no gradients or filters, and only the stroke widths you specified |

## Rendering

- SVG to PNG on macOS: `qlmanage -t -s 400 -o <out-dir> <file>.svg`. On Linux: `rsvg-convert -w 400 <file>.svg -o <out>.png`, or open the SVG with the headless Chrome command below.
- HTML page to PNG: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --force-prefers-reduced-motion --window-size=1240,<height> --screenshot=<out>.png file://<page>.html`. Make the window at least the page's full height, then crop to the content, or the screenshot is cut off: `references/gallery.jpg` is 1240 × 4063 and was taken at 1240,6000, then cropped to the content. The reduced-motion flag gives a still frame, with no character caught mid-blink. On Linux, run `google-chrome` or `chromium` with the same flags.
- Rebuild the gallery after you change a rig: `node rig/build-gallery.mjs`, run from the skill folder.

## Common mistakes

- **Generic blob:** a round body, two dots and a smile, with no tell and no nature. Go back to the brief and the archetype table.
- **Drawing before the brief:** the user then rejects the concept, not the drawing, and every pose is wasted.
- **Hairline limbs:** single thin strokes on a body with a heavy outline read as a different drawing style.
- **Reusing the reference characters:** the five rigs teach each archetype. A new mascot gets its own body, tell and palette; start from a rig's structure, not its look.
- **Specs without previews:** an animation that only exists as prose has not been checked. Make it run in the preview page.
- **Unviewed SVGs:** coordinates that look right in code often overlap or float. Render and look.
- **Rigid parts that break at joints:** when a body part rotates, its joint has to be hidden under another part (a cuff, a sleeve, the body) or drawn as a bend. Check the most extreme pose first.


Created by [Yunaik](https://github.com/Yunaik). [License](LICENSE).
