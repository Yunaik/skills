<p align="center"><img src=".github/readme/banner.webp" width="100%" alt="Unslop your AI work. Design, slides and text. 15 skills for Claude Code and Codex. On the right: a slop sentence crossed out above a plain one, slide covers, a keyboard screen, posters and a cassette mascot."></p>

<h1 align="center">Useful design, slides and text from AI agents</h1>

<p align="center">
  <a href="https://github.com/Yunaik/skills/actions/workflows/check.yml"><img src="https://github.com/Yunaik/skills/actions/workflows/check.yml/badge.svg?branch=main" alt="Checks"></a>
  <a href="#install"><img src="https://img.shields.io/badge/Claude_Code-%2Fui-ff5e30" alt="Claude Code: type /ui"></a>
  <a href="#install"><img src="https://img.shields.io/badge/Codex-%24ui-1b248c" alt="Codex: type $ui"></a>
  <a href="ATTRIBUTION.md"><img src="https://img.shields.io/badge/licence-MIT_%2B_CC_BY_4.0-555" alt="Licences: MIT and CC BY 4.0"></a>
</p>

<p align="center">
  <a href="#see-three-directions-before-you-pick-one">Design</a> · <a href="#start-your-slides-from-the-finding">Slides</a> · <a href="#cut-the-sentences-that-say-nothing">Text</a> · <a href="#all-15-skills">All 15 skills</a> · <a href="#install">Install</a> · <a href="#before-you-run-the-tools">Permissions</a> · <a href="#credits">Credits</a> · <a href="CONTRIBUTING.md">Contribute</a>
</p>

AI gives me a first draft in minutes. Then I spend the time I saved on removing purple gradients, emoji cards and sentences that say nothing.

These 15 skills for Claude Code and Codex give the agent rules, examples and checks for design, slides and text. For design, the agent shows you options with their pros and cons. For text, it asks when a fact is missing. You make the calls and correct the details.

They're for professionals and builders, at work or on personal projects. I also made them for people who can't afford a designer.

```sh
npx skills add Yunaik/skills --skill ui html-slides ai-rhetoric-lint
```

This installs the three to start with. Type `/ui`, `/html-slides` or `/ai-rhetoric-lint` in Claude Code and describe what you want. In Codex, use `$` in place of `/`. The install needs Node.js and no API key. It took 4 seconds on my Mac.

## See three directions before you pick one

<img src=".github/readme/directions.webp" width="100%" alt="The same keyboard screen four times. Before: three suggested words with no hint. A: the chosen word is marked. B, picked: arrows show the swipe for the typed word and for the suggested word. C: the chosen word is on the space bar.">

[Flicky](https://github.com/Yunaik/flicky-keyboard) is my open-source keyboard. You swipe to correct a word, and nothing on the screen said which swipe writes which word. I used the redesign guide, now part of [`ui`](skills/ui/), to get mocks and told the agent it could go "as drastic or small as you want".

It drew A, B and C with the pros and cons of each, and recommended B. B puts the arrow of the swipe next to the word. It also makes the keyboard taller and leaves less room for long words. I went with B, and [a draft pull request](https://github.com/Yunaik/flicky-keyboard/pull/9) has the code for Android, iPhone and HarmonyOS.

> Redesign the main screen of my app. Show me three directions as HTML mocks next to the original, from small to drastic. Recommend one.

## Start your slides from the finding

<a href="skills/html-slides/README.md#choose-a-template"><img src=".github/readme/slides.webp" width="100%" alt="Six slide covers with large illustrations. Their titles are “Freight volume grew 18%”, “The grove led in moth visits”, “Empty seats can fund local gigs”, “Type size sets the reading order”, “The courtyard opens the show” and “Lunch orders peak at noon”."></a>

<sub>Six of the 20 templates, with example content.</sub>

[`html-slides`](skills/html-slides/) drafts the titles in order, and each title states one claim. The deck is a single HTML file. You can edit it in the browser without a connection and print it to PDF.

> Turn our route study into a five-slide technical briefing. Return a local HTML file and a PDF.

## Cut the sentences that say nothing

```diff
- Our findings underscore
- the importance of
- rigorously evaluating
- proposed methods and
- openly reporting
- negative or inconclusive
- results to advance our
- understanding of the
- challenges in deep
- learning.
! Puffery.
! What did the study find?
+ The regularization term
+ did not improve test
+ accuracy. In some cases,
+ accuracy fell.
```

Does the first sentence sound familiar? It's AI slop. It's annoying, and sometimes I catch myself talking like that.

It is the last sentence of the conclusion in [a paper written by Sakana's AI Scientist](https://github.com/SakanaAI/AI-Scientist-ICLR2025-Workshop-Experiment/blob/master/compositional-regularization/annotated_paper.pdf). Reviewers at an ICLR 2025 workshop [scored it above the average acceptance threshold](https://sakana.ai/ai-scientist-first-publication/). It was an agreed experiment, and the paper was withdrawn afterwards. The paper gives the finding in section 4.2.2 and in its conclusion. The lines marked `+` are my plain version of it.

[`ai-rhetoric-lint`](skills/ai-rhetoric-lint/) quotes each hit, names the rule and suggests a rewrite. It isn't allowed to make up a fact. When the text has no finding, the linter asks you for it.

> Lint this README and give each finding a location, rule and rewrite.

## Try the motion before it goes into your app

<picture><source media="(prefers-reduced-motion: reduce)" srcset=".github/readme/motion-still.webp"><img src=".github/readme/motion.webp" width="100%" alt="Six looping studies: a landscape changes colour through a moving mask, a drinks can turns from Citrus to Mint, lens parts separate, posters expand in a strip, a foil card catches the light and a landscape turns into print dots."></picture>

<sub>Motion studies that Codex drew in code.</sub>

When movement could explain something, [`ui`](skills/ui/) shows you a still and one working preview with the same content. You compare them before anything changes in your project. It also plans the version for people who turn motion off.

> How could visitors inspect the dial on our radio?

## Give your product a character

<a href="skills/mascot-design/"><picture><source media="(prefers-reduced-motion: reduce)" srcset=".github/readme/mascots-still.webp"><img src=".github/readme/mascots.webp" width="100%" alt="Five moving mascots: a pigeon staring at a phone, a potted flower, a smug purple pebble, a rubber stamp with an approved form and a cassette tape."></picture></a>

<sub>The reference characters that come with the skill.</sub>

[`mascot-design`](skills/mascot-design/) starts with the character's job in your app, then draws it in SVG with poses for moments such as idle, success and error.

> Design a small origami bird that shows when a document is saving, saved or offline.

## You still make the call

In one mock, the agent put "Esc Esc" next to a crossed-out microphone. I couldn't tell what it meant and said so. It moved the microphone and wrote "Esc Esc to stop" beside the button. I pointed out that the microphone had moved away. The agent called that a mistake and put it back in a fixed place.

People draft, brainstorm and correct. The agent draws the options, measures and does the repetitive parts.

I don't think it will ever be as good as a great designer. What it knows about design comes from people. My guess is that it gets you 80 to 90% of the way. That can be enough to get something out.

## All 15 skills

### Interfaces

| Skill | When to use it |
| --- | --- |
| [`ui`](skills/ui/) | Start here. Compare directions, build a screen, redesign a generic one, fix layout or tune motion. |
| [`ux-review`](skills/ux-review/) | Review a user journey for confusing choices, hidden actions, loss of input and recovery problems. |
| [`color-analysis`](skills/color-analysis/) | Measure contrast and colour relationships on a screen, image or palette. |

### Visuals and marketing

<a href="skills/design-references/"><img src=".github/readme/posters.webp" width="100%" alt="A wall of tilted posters in different print styles: a chrome spiral, optical circles, a neon motel sign, a perfume bottle, a jet over mountains, a psychedelic flower and a bank of control-room screens."></a>

<sub>Codex drew every poster above in code, without image files. The styles come from <a href="https://www.youtube.com/shorts/15smag4zpXE">Charles Liu's graphic references</a>, now search terms in <a href="skills/design-references/references/directions.md"><code>design-references</code></a>.</sub>

| Skill | When to use it |
| --- | --- |
| [`html-slides`](skills/html-slides/) | Build a slide deck from a template, edit it offline and print a PDF. |
| [`mascot-design`](skills/mascot-design/) | Design, draw or animate an original product mascot. [See five of them](skills/mascot-design/references/gallery.jpg). |
| [`design-references`](skills/design-references/) | Find and credit examples of visual work for a brief or mood board. |
| [`style-extraction`](skills/style-extraction/) | Derive a reusable visual guide from supplied examples. |
| [`hero-mockups`](skills/hero-mockups/) | Plan and render alternative images for the first screen of a landing page. |
| [`store-screenshots`](skills/store-screenshots/) | Design and export App Store or Google Play screenshot sets from real application captures. |
| [`product-launch-video`](skills/product-launch-video/) | Storyboard and render a software launch video from actual product interactions. |

### Writing, analysis and releases

| Skill | When to use it |
| --- | --- |
| [`ai-rhetoric-lint`](skills/ai-rhetoric-lint/) | Find formulaic rhetoric, vague claims and missing evidence in prose. |
| [`interactive-lesson`](skills/interactive-lesson/) | Create a short browser lesson with demonstrations, questions and optional narration. [See an example](skills/interactive-lesson/examples/anti-aliasing/). |
| [`subscription-analytics`](skills/subscription-analytics/) | Analyse subscription trials, conversions, cancellations and pricing experiments from a dated export. |
| [`visual-review`](skills/visual-review/) | Build a local review page with numbered changes, recordings and decisions for the requester. |
| [`oss-readiness`](skills/oss-readiness/) | Audit a repository before public release. |

## Install

You need Node.js and npm. Run one of these from your project directory and choose your agent.

```sh
npx skills add Yunaik/skills --skill ui
```

```sh
npx skills add Yunaik/skills --skill '*'
```

The first installs one skill, the second installs all 15. For a reproducible installation, check out a commit you have reviewed and run `npx skills add . --skill ui` from that checkout.

## Before you run the tools

A skill runs with your agent's permissions. Read its scripts first, and use test accounts and local copies of your files.

Some skills also need Python, Node.js, Chrome or FFmpeg. Each skill's README lists what it needs, and installing a skill does not install those tools. Hero images and store artwork call paid image services only after you approve the request. Lessons use your browser's speech by default. Keep confidential material out of external services. See the [security guidance](SECURITY.md).

## Credits

Most of these skills are adapted from [Charles Liu's collection](https://github.com/LemonFace0309/charles-skills). The redesign guide also builds on [Damir Sokolovsky's Unslop](https://github.com/heydamir/unslop). The slide stage draws on [Zara Zhang's Frontend Slides](https://github.com/zarazhangrui/frontend-slides). Thank you all.

The redesign guide, its tools, its evaluation cases and the adapted Unslop tests use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The other guides and skills use MIT. [ATTRIBUTION.md](ATTRIBUTION.md) lists the source revisions and exceptions.

[Contributing and testing](CONTRIBUTING.md) · [Changes](CHANGELOG.md)
