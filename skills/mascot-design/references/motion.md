# Motion

## Targets

- 200 × 200 canvas, 60 fps.
- Loops of 3 to 7 s, about 4 s typical, small enough to use throughout the app.
- 30 to 50 parts per file: every loop is a rig of separate parts (body, eyes, lids, mouth, arms, prop), not redrawn frames.
- Animations are named after verbs and moods: idle, thinking, yawning, stretching, running, sleeping, smug, angry, drinking tea.

## The motion spec: one row per animation

Every mascot delivery has this table. Write it before animating.

| Name | Trigger in the product | Kind | Length | Parts that move | Easing | Reduced motion |
|---|---|---|---|---|---|---|
| idle | home screen, no event | loop | 4 s | body breathe 2.5 %, blink at 92 % | ease-in-out | still frame, eyes open |
| success | goal reached | one-shot | 0.9 s | squash, jump 12 px, land squash | cubic-bezier(.3,.7,.4,1) | swap to the happy still |

- **Kind:** loop (idle, working, sleeping, state) or one-shot (success, error, entrance), which ends on a still pose.
- **Length:** a loop file is 3 to 7 s, the cycle the app plays before it repeats; short moves (a 0.3 s bounce, a 0.9 s head bob) repeat inside it. One-shots are 0.4 to 1.2 s.
- **Reduced motion:** every animation names the still frame shown under `prefers-reduced-motion`.

## Vocabulary (CSS keyframes in `rig/build-gallery.mjs`)

| Move | What it does | Typical use |
|---|---|---|
| breathe | scale(1.025, .975) from the feet, 3 to 4 s | idle, sleeping |
| blink | eyes scaleY to .1 for 3 % of a 4 s loop | every idle; never on the same beat for two characters |
| signature | the archetype's own move (pigeon head bob 0.9 s, gang bounce-walk 0.3 s alternate) | idle for A and E |
| squash and stretch | wide-flat on take-off and landing, tall-thin in the air | success, hop |
| shake | ±5 px for the first 40 % of 1.6 s, then hold | error |
| sway | rotate ±3° around the base of the part | plants, antennae, ears |
| rock | rotate ±4° around the bottom centre, 2.4 s | no-limb characters (archetype C) |
| wave | a limb group rotates around its shoulder point | onboarding, greeting |
| drift | a prop (z, drop, sparkle) moves up 14 px and fades | sleeping, watering, reward |
| decay | interpolate the state parts by a 0 to 1 value | archetype B's scale, driven by app data |

## Rig rules

- Every moving part is its own group with a class (`head`, `bodyg`, `plant`, `wave`, `blink`) and an explicit `transform-origin` in canvas pixels at its joint.
- Squash from the feet (origin at the shadow line), rotate limbs from the shoulder, rotate plants from the soil.
- Overlapping action: secondary parts (prop, ear, leaf) start 0.1 to 0.2 s after the body.
- In a group, offset identical loops by 0.1 to 0.2 s so characters never move in lockstep.
- Export target: CSS or SVG for web previews; Lottie (Bodymovin) or Rive for apps. Keep the part names identical across all of them.

## Checking motion

A headless screenshot shows only frame 0. To see an animation, render a frame strip: the same pose four to eight times, each copy paused at a different point of the cycle.

```css
.frame svg *{animation-play-state:paused!important}
.frame.f1 svg *{animation-delay:calc(var(--len) * -0.25)!important}
.frame.f2 svg *{animation-delay:calc(var(--len) * -0.5)!important}
.frame.f3 svg *{animation-delay:calc(var(--len) * -0.75)!important}
```

Set `--len` to the animation's length on the strip (`style="--len:0.9s"`), screenshot the strip with headless Chrome, and look at it. Every frame should show one connected character with nothing clipped by the canvas.
