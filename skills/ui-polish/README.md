# UI polish

Check a working interface for layout shifts, missing feedback, focus problems and motion glitches.

## Install

```sh
npx skills add Yunaik/skills --skill ui-polish
```

## Try it

> Review the save dialog at 390 and 1440 pixels. Check keyboard access and failed saves.

Capture the interaction at its real size. Exercise failures and interruptions. Check focus, hit areas and reduced motion. Report the weakest behaviour with a reproduction, measured evidence and a proposed fix.

## Requirements

Use Node.js 22.12 or later and Chrome for captures. Run `npm ci --prefix scripts` inside the installed skill. Recording analysis also uses FFmpeg.

## Credits

Adapted by Yunaik from [charles-polish](https://github.com/LemonFace0309/charles-skills/tree/b909ba23f47edd0073098d5b24149350d65cff03/skills/design/charles-polish) by Charles Liu. [License](LICENSE).

### Charles Liu’s source notes

> My own ideas, with inspiration from Emil Kowalski's UI polish and animation skills ([aiforui.dev](https://aiforui.dev)),
> Josh Puckett's [Interface Craft](https://www.interfacecraft.dev) and Diego Haz's
> [nested corners](https://x.com/diegohaz/status/2127073853612462480) video, rewritten in my own words.
