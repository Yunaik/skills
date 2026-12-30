# Skills for Claude Code and Codex

Use these 15 skills to design interfaces, create visual materials, analyse subscriptions, review prose and check open source releases. Each skill includes instructions, a sample request and its license. Install just the ones you use.

## Start with `ui` for interface design

From a project directory with Node.js and npm, run the following command and choose your agent.

```sh
npx skills add Yunaik/skills --skill ui
```

In a new session, type `/ui` in Claude Code or `$ui` in Codex. Describe what you want to build or what feels wrong. The agent chooses a [guide](skills/ui/README.md#examples) from your request and the screen.

> Review the save dialog at phone and desktop widths. Check keyboard access, slow responses and failed saves. Describe what you could reproduce and leave the code unchanged.

To install the collection, use `npx skills add Yunaik/skills --skill '*'`. For a reproducible installation, check out a reviewed commit and run `npx skills add . --skill ui` from that checkout.

## Interface design

| Skill | When to use it |
| --- | --- |
| [`ui`](skills/ui/) | Start here for new screens, redesigns, layout fixes, motion and finishing passes. |
| [`ux-review`](skills/ux-review/) | Review a user journey for confusing choices, hidden actions, loss of input and recovery problems. |
| [`color-analysis`](skills/color-analysis/) | Measure contrast and colour relationships on a screen, image or palette. |

## Visual design and marketing

| Skill | When to use it |
| --- | --- |
| [`design-references`](skills/design-references/) | Find and credit examples of visual work for a brief or mood board. |
| [`style-extraction`](skills/style-extraction/) | Derive a reusable visual guide from supplied examples. |
| [`hero-mockups`](skills/hero-mockups/) | Plan and render alternative images for the first screen of a landing page. |
| [`store-screenshots`](skills/store-screenshots/) | Design and export App Store or Google Play screenshot sets from real application captures. |
| [`product-launch-video`](skills/product-launch-video/) | Storyboard and render a software launch video from actual product interactions. |
| [`mascot-design`](skills/mascot-design/) | Design, draw or animate an original product mascot. |
| [`html-slides`](skills/html-slides/) | Choose from [20 slide templates](skills/html-slides/assets/templates/index.html), edit a deck offline and print a PDF. |

## Analysis, writing and development

| Skill | When to use it |
| --- | --- |
| [`subscription-analytics`](skills/subscription-analytics/) | Analyse subscription trials, conversions, cancellations and pricing experiments from a dated export. |
| [`interactive-lesson`](skills/interactive-lesson/) | Create a short browser lesson with demonstrations, questions and optional narration. |
| [`visual-review`](skills/visual-review/) | Build a local review page with numbered changes, recordings and decisions for the requester. |
| [`ai-rhetoric-lint`](skills/ai-rhetoric-lint/) | Review prose for formulaic rhetoric, vague claims and inflated language. |
| [`oss-readiness`](skills/oss-readiness/) | Audit a repository before public release. |

## More examples

[View the mascot gallery](skills/mascot-design/references/gallery.jpg) or [try a lesson about anti-aliasing](skills/interactive-lesson/examples/anti-aliasing/).

## Tools and permissions

The agent reads a skill’s instructions when it selects that skill. Some tasks also need Python, Node.js, Chrome or FFmpeg. Each skill README lists its requirements. Installing the instructions does not install these tools.

Review scripts before execution. Use test accounts and local copies of inputs. Hero rendering and store artwork require explicit approval for paid image requests. Browser speech is the default for lessons. Keep confidential material out of external services. See [security guidance](SECURITY.md).

## Credits and verification

Yunaik adapted selected skills by [Charles Liu](https://github.com/LemonFace0309/charles-skills) and combined his redesign procedure with [Damir Sokolovsky’s Unslop](https://github.com/heydamir/unslop). The redesign guide, its tools and its evaluation cases use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The other guides and skills use MIT. See [source revisions, credits and exceptions](ATTRIBUTION.md).

[Contributing and testing](CONTRIBUTING.md) · [Changes](CHANGELOG.md)
