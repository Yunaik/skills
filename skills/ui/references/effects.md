# Preview an effect against a still

Identify what the visitor should learn from the movement. For a new creative direction, show a still and one small working mock with the same content before integrating the effect. For advice only, describe both views. In either case, explain how to use the control by keyboard and touch and what appears with reduced motion. Keep a finished screen intact during review. A user who already chose an effect can see it directly in the requested preview.

## Start with the visible change

| Visitor task | Try in the mock | Still or low-motion equivalent |
| --- | --- | --- |
| Compare two finishes | Align the crops. Map a labelled range input to a [clip-path wipe](design/references/layers.md#reveals). Try a liquid edge only if the material warrants it. | Two labelled images or a switch |
| Inspect an internal part | Move a circular mask between matching exterior and cutaway drawings. Let the part list position the lens on focus or tap. | Annotated section drawing and part list |
| Understand assembly | Separate aligned parts along one axis. Keep the leader lines attached, then reverse to reassemble. | Exploded diagram with labels |
| See the back of a product | Rotate a pair of views with perspective. Change faces edge-on. Keep the price and controls still. | Front and back buttons |
| Inspect a finish | Map pointer position to a narrow highlight clipped to the material. Limit tilt and reset on exit. | A fixed highlight with a clear material label |
| Explore a collection | Compare a cylindrical carousel, a spiral or an expanding image strip with a list. Preserve reading order and provide previous and next controls. | Labelled grid with the same links |
| Review a document change | Animate a clipping boundary, page fold or pinched sheet into its destination. Keep the changed item identifiable. | Show the result with a short status message |
| Follow a sequence | Compare a page fly-through or media tunnel with linked sections. Move the camera inside an optional preview. | Direct section links and an ordered sequence |
| See how a design was made | Reveal layers in order with simulated cursors. Label the demonstration and distinguish it from live editing. | Annotated steps with a final image |
| Explore a playful illustration | Try a click impulse, a particle breakup, a pixel reveal or a short image trail. Limit particle count and lifetime. Keep interaction outside the text. | Original artwork with the same task available |

For text around a still shape, try a float with `shape-outside`. Test resizing and font loading. For a moving shape, check whether a fixed column preserves the reading order. For texture, see [halftone and dithering](redesign/references/effects.md#halftone-dots). For a real spatial scan, check the [tool directory](libraries.md).

## Decide whether to keep it

1. Show all essential content on first paint. Keep scrolling native. Make every destination reachable by keyboard, touch and pointer. A reveal cannot be the only way to read a label.
2. Test interruption, reversal and repeated input. When reduced motion is requested, show the result directly or let the user step between stills. Stop loops offscreen and release resources when the view closes.
3. Compare load size and frame times on the target device with and without the effect. Try missing images and unavailable graphics acceleration. Report untested devices. Keep the still when the effect obscures the task or the cost outweighs its benefit.

Based on Charles Liu’s [website effects](https://www.youtube.com/shorts/_U7rycD7lPA), [product and gallery examples](https://www.youtube.com/shorts/iUY_UQDmDqA), [portfolio interactions](https://www.youtube.com/shorts/rk6cuh30DpU) and [image reveals](https://www.youtube.com/shorts/FQbRz0QiCBY).
