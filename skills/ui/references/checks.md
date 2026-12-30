# Test the parts of the screen that can fail

Choose rows that match the screen. Use the actual build, first at its narrowest width and then at desktop width. With only notes or a screenshot, list the reported symptoms and the tests still needed. Keep fixes local to the reported task.

| Area | Exercise | Expected result |
| --- | --- | --- |
| [Adjacent links](https://www.youtube.com/shorts/m8paMnm0QbE) | Move the pointer slowly across a navigation row. Tab through it. | In a continuous list, put space inside each target. Exactly one link responds at a boundary. Focus remains visible. Keep unrelated buttons separate. |
| [Fixed headers](https://www.youtube.com/shorts/2uQS0QbtX1Y) | Follow an anchor, reload its URL, then enlarge text until the header wraps. | The entire destination heading stays visible. Use scroll padding on the scrolling container or scroll margin on the target. Account for the actual header height once. |
| [Saved appearance](https://www.youtube.com/shorts/2uQS0QbtX1Y) | Save a theme opposite to the system preference. Reload slowly and inspect the first visible frame. | The page uses the chosen theme before it paints. Test the system default without a saved choice. |
| [Mobile height](https://www.youtube.com/shorts/O93M2pEJank) | Show and hide the browser bars. Open the keyboard in a sheet and scroll to its end. | The last control stays reachable. Try `svh` for a panel that keeps its height when browser bars move, or `dvh` for one that resizes with the visible viewport. Contain scrolling where the background must stay still. |
| [Input](https://www.youtube.com/shorts/AW9TC-tykp4) | Check email, number and chat fields on a phone. Try the return key, keyboard submission and multiline text. | Choose the input type and keyboard hint for the value. Use `enterkeyhint` to match the actual command. Preserve expected line breaks. |
| [Verification codes](https://www.youtube.com/shorts/XwUc9ER4lR4) | Type, paste and autofill `012345`. Replace a middle digit and retry after an error. | Preserve the code as text. For a numeric code, try one labelled input with `inputmode="numeric"` and `autocomplete="one-time-code"`. A segmented display can draw from that field. Test autofill on a real device. |
| [Sharing](https://www.youtube.com/shorts/M4wg2qUXmu8) | Inspect the public page title, description and preview image for two different routes. | The preview identifies the correct page. Check metadata locally before using any external preview service. Keep private URLs and content local. |
| [Linked evidence](https://www.youtube.com/shorts/zGY_04fiFxU) | Hover a citation, focus it by keyboard and tap it. Move to a second source, then dismiss. | Identify the corresponding passage with a visible cue beyond colour. Clear stale highlights and return focus when a popup closes. |
| [Selected type](https://www.youtube.com/shorts/SXtllv9iXUI) | Select the longest tab and switch back. Compare the positions of its neighbours. | Prefer an underline or surface change. If the brand requires a weight change, reserve the wider label width without duplicating its accessible name. |

For a purchase or subscription, show the full price, billing interval and next commitment before confirmation. Verify any deadline, review, savings figure or promised reminder. Treat [persuasion examples](https://www.youtube.com/shorts/GjXCIfS3b08) as prompts for a choice review. Remove invented urgency and preselected extras. Preserve the user's ability to decline.

## What familiar cues tell the user

Use these design history examples to diagnose a missing cue. The linked Shorts by Charles Liu are starting points for research. Verify historical claims independently before publishing them.

| Cue | Question for the design |
| --- | --- |
| [Scroll resistance](https://www.youtube.com/shorts/xBWoJA6uVOw) | Can people tell they reached the end? Keep native behaviour where available. |
| [Pull to refresh](https://www.youtube.com/shorts/W6ecHBknE1Y) | Can a person refresh without knowing the gesture? Show progress and a way to retry. |
| [Double click](https://www.youtube.com/shorts/StDriHG0w0c) | Can someone open a selected item with a visible command or keyboard shortcut? |
| [Folded file corner](https://www.youtube.com/shorts/9I-p7QCadGA) | Does a filename or type label identify the document when the icon is unfamiliar? |
| [Menu icon](https://www.youtube.com/shorts/7NAkXWmkc5U) | Can users locate frequent destinations and tell whether the menu is open? |
| [Link colour](https://www.youtube.com/shorts/pQhTgqq2Tl0) | Can users distinguish links in a paragraph without colour or hover? Try an underline and visible focus. |

Additional examples above draw on Charles Liu’s mobile, typography and redesign Shorts. The tests are proposals. Report only checks you performed.
