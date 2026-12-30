# The five archetypes

Most strong vector mascots fall into one of five archetypes, or one of the non-vector directions at the end. Each archetype has a reference character in `rig/rigs.mjs`; open `references/gallery.html` to see them animated.

Pick the archetype from the brief, not from taste: the question is what the mascot has to do in the product.

| | Archetype | Pick it when | Reference character |
|---|---|---|---|
| A | Animal with a tell | The product fights a habit, and the user should laugh at it, not feel judged | Pidge, pigeon with pinned pupils |
| B | Object with a decay scale | One number in the app goes up and down and the user should want to protect it | Sprig, sprout that wilts |
| C | Family where the face does the talking | Many features or categories each need a character, and one must not crowd the UI | The Pebbles, five stones |
| D | Abstract business object as a character | B2B or a serious subject that is hard to picture | Stomp, a rubber stamp |
| E | Rubber-hose sticker gang | A creative or playful brand that needs many stickers and loud personality | Tape, Cone and Dice |

## A. Animal with a tell

- **Choose the animal for its nature.** Its reputation has to match the product's problem: pigeons peck at anything shiny, goats eat everything, cats knock things off tables. The joke lands on the animal, not the user.
- **The tell:** one feature that changes with app state and is readable at icon size. Pidge's is pinned pupils. Design the tell before the pose sheet.
- **Line:** one dark, non-black outline colour (#2B2D42-ish) at three weights: 3 px outline, 4 px limbs, 2.5 px details on a 200 canvas. Flat fills, one shade tone, at most one glossy accent.
- **World:** pastel scenes behind it (park, picnic, rooftop), so the animal can stand in for stock photos on the website.
- **Signature motion:** whatever the animal is known for doing (the pigeon's head bob). It becomes the idle loop.

## B. Object with a decay scale

- **Body:** a soft simple object, stylised enough to be friendly but still recognisable.
- **Line:** tonal outlines, each part outlined in a darker shade of its own fill, never black: 3 px outline, 4 px limbs and stem, 2 px details. This is what makes it read cute, not harsh.
- **Scale:** 4 to 6 named states from best to worst (Sprig: thriving, fine, droopy, wilted). Each step changes the silhouette, not only the colour, so it still reads when small.
- **The part that changes:** keep the face on a part that never decays (Sprig's pot) and put the decay elsewhere (the plant), or let the whole body sag. Decide which on purpose.
- **Variants:** many of them, each the same body plus exactly one prop and one pose for one job: a blocker preset, a streak, a focus timer, an empty state.

## C. Family where the face does the talking

- **No outline.** Flat base, one shade (the base shape offset inside a clip), one highlight ellipse at the top left.
- **Face recipe:** dark oval eyes with a white glint, a small mouth, no nose. The same recipe on every member, at the same size relative to the body.
- **Family:** 5+ shapes and colours, one per feature or category (Pebbles: round, tall, flat, small, point).
- **Expression sheet:** at least 8 faces on the hero member before any scene work.
- **Simplify the object** until the face carries everything; drop the details that compete with it.

## D. Abstract business object as a character

- **Find the object:** list the physical tools of the trade (stamp, ledger, key, stapler, hole punch) and pick one whose shape has an obvious "face" area: a stamp's knob, a key's bow. Skip objects already famous as someone else's character.
- **Line:** black at three fixed weights (6 px outline, 4 px limbs, 2.5 px details on a 200 canvas), white fill.
- **Colour:** exactly one brand colour, used on the one object in each scene that carries the message (the red folder, the red ink), plus a pale tint of it as a blob behind the scene.
- **Limbs:** stick arms and legs with round hands and small black shoes.
- **Scenes as metaphors:** each website section gets one literal metaphor for an abstract idea (filing a folder = organising, stamping a page = approval, watering a plant = growth).

## E. Rubber-hose sticker gang

- **Cast:** 6+ everyday objects of the user's craft, each one simple shape. Turn a feature of the object into eyes (cassette reels, dice pips).
- **1930s rubber-hose kit:** thick noodle limbs (6 px), white four-finger gloves, big shoes with white soles.
- **Line:** heavy black outline (5 px), 6 px limbs, 2 px details, a white sticker border (16 px) under the whole silhouette, halftone dots for shading on one side only.
- **Palette:** black, white and exactly two loud colours. The fixed kit and palette are what let dozens of stickers read as one set.
- **Motion:** the bounce-walk, the same loop on every member with staggered offsets.

## Directions with no vector rig

Offer these when the brief calls for them; they need image or 3D tools, not a vector rig.

- **Retro painted:** painterly mid-century portraits and spot illustrations, used as a whole brand world.
- **3D icons and characters:** soft clay or dark glossy renders.
- **One mascot plus slogan stickers:** the mascot carries the voice of the brand; the stickers do the talking.
- **Simple robot in poses:** a round robot head in a handful of poses, for AI or tech products. Archetype D's rules apply if you draw it as vector.
