---
name: ui
description: "Design or review a user interface. Explore visual directions for a page, compare interactive effects and browser libraries, build a component, redesign a generic or AI-generated screen, fix layout or typography, or tune motion."
license: MIT AND CC-BY-4.0
---

# UI design

Infer the task from the request and the current screen, code or screenshot. Choose the most specific matching guide below. Read only that guide first. Ask for missing input only when it would change the work. The user can describe the problem in their own words.

| What the user needs | Guide | First check |
| --- | --- | --- |
| A new screen, component or set of states | [Design](references/design/GUIDE.md) | Identify the main task and map inputs to loading, empty, error and success states at the smallest supported width. |
| A different visual direction for an existing screen, including requests to remove generic AI styling | [Redesign](references/redesign/GUIDE.md) | Capture the original and propose a direction before editing. Preserve content and behaviour. Check other pages that share the theme. |
| One local problem with alignment, spacing, labels, wrapping or type | [Details](references/details/GUIDE.md) | Measure the affected element. Limit the change to that problem and check long labels at narrow widths. |
| A transition, gesture, timing or interruption problem | [Motion](references/motion/GUIDE.md) | Check triggers, reversal, repeated input and reduced motion. |
| A finishing pass, several symptoms, or a working screen that just feels off | [Polish](references/polish/GUIDE.md) | Reproduce the weakest interaction. Check layout shifts, feedback, focus and hit areas. Keep the visual direction unless asked to change it. |

If the price jumps as the digits change, check digit widths. For a washed-out crossfade, check compositing in the [layers guide](references/design/references/layers.md). A drawer that jumps when interrupted suggests motion. For a mixed request, start with the underlying cause and consult a second guide only for a separate need. For example, design the new drawer before tuning its opening animation.

## When to consult examples

After choosing the guide, apply the matching rows automatically. Keep a focused fix within its original scope.

| When | What to do |
| --- | --- |
| The visual direction is open | Try distinct [compositions](references/directions.md) with the same content. Show the strongest candidates and recommend one. Keep an approved direction. |
| An interaction could explain the product, or the user requests a creative effect | Compare a still view with one [effect preview](references/effects.md) before integrating it. |
| The current components and browser features cannot produce the requested effect, or the user asks about tools | Check the [library directory](references/libraries.md). Explain the tradeoff before suggesting a dependency. |
| Building or reviewing a screen | Run the applicable [interaction checks](references/checks.md). Use the convention examples when a familiar cue or shortcut is missing. |

Respect the requested scope, project rules and accessibility requirements throughout. For a review or audit, report evidence and proposed changes, then stop. Leave the project unchanged. For edits, verify the affected states and widths. Label anything you could not verify. A still image cannot establish animation timing or keyboard behaviour.

Resolve relative paths from each guide’s directory. In commands, `<skill>` means the folder containing this SKILL.md. Check the [tool requirements](README.md#tools) before capturing frames. Use scripts only on trusted inputs.

## Credits

Yunaik combined five guides by Charles Liu, including the adaptation of Damir Sokolovsky’s Unslop. See the [credits and changes](README.md#credits) and [licenses](LICENSE).
