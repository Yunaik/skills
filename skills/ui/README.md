# Start here for UI design

Use `/ui` in Claude Code or `$ui` in Codex. Describe what you want to build or what feels wrong. The agent picks the guide. You can also ask in plain language.

```sh
npx skills add Yunaik/skills --skill ui
```

## Examples

| Request | Where the agent starts |
| --- | --- |
| Design a search page for a library. Include the first visit and failed searches. | [Design](references/design/GUIDE.md) |
| This booking page looks like an AI template. Propose a new direction and keep the booking flow. | [Redesign](references/redesign/GUIDE.md) |
| The prices jump when the digits change. Keep the typeface. | [Details](references/details/GUIDE.md) |
| The filter drawer snaps shut when I tap twice. | [Motion](references/motion/GUIDE.md) |
| The save dialog feels off. Review it on phone and desktop. Leave the code unchanged. | [Polish](references/polish/GUIDE.md) |

For an open visual brief, the agent compares [design directions](references/directions.md) on the same content. Ask “How could visitors inspect the dial on our radio?” to see when the agent would preview an [interactive effect](references/effects.md). The [library directory](references/libraries.md) lists optional tools. The [screen checks](references/checks.md) also apply to existing designs.

## Tools

A screenshot or source files can answer many layout questions. Use a running interface to test interactions. For frame captures, use Node.js 22.12 or later and Chrome. Run `npm ci --prefix references/polish/scripts` from this skill’s directory. For redesign snapshots, install Playwright in the working project and provide Chromium or Chrome. Recording analysis and video export also use FFmpeg.

## Credits

Yunaik combined the five procedures under one command and updated the paths and evaluation cases. Charles Liu wrote the [design](references/design/README.md#credits), [details](references/details/README.md#credits), [motion](references/motion/README.md#credits) and [polish](references/polish/README.md#credits) guides. Those guides and the routing instructions use [MIT](LICENSE).

The [redesign guide and tools](references/redesign/README.md#credits) combine Damir Sokolovsky’s [Unslop](https://github.com/heydamir/unslop) and [Charles Liu’s adaptation](https://github.com/LemonFace0309/charles-skills). Keep both credits under [CC BY 4.0](references/redesign/LICENSE).
