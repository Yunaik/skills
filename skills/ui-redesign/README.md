# UI redesign

Redesign an existing interface that looks generic or AI-generated. Preserve its real content and working features.

## Install

```sh
npx skills add Yunaik/skills --skill ui-redesign
```

## Try it

> Audit this booking page for generic UI. Show the proposed direction before editing.

Capture the original screen and identify what distinguishes this product. Propose a direction before editing. Check every page affected by a shared theme. For an audit, stop at the proposal.

## Requirements

For snapshots, install Playwright in the working project and provide Chromium or Chrome. Video exports also use FFmpeg. Use the included scripts only on trusted inputs.

## Credits

Adapted by Yunaik from [Unslop](https://github.com/heydamir/unslop/tree/86c7e48a902b3ebab404a79489efdf16ae068773/skills/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)) and [Charles Unslop](https://github.com/LemonFace0309/charles-skills/tree/b909ba23f47edd0073098d5b24149350d65cff03/skills/design/charles-unslop) by Charles Liu. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Keep both credits. [License](LICENSE).

Charles revised the audit order and added shared theme checks. Yunaik combined that procedure with Damir’s snapshot tool, visual examples, Chinese, Japanese and Korean typography guidance and optional story renderer. The original video credit remains in the renderer.

### Charles Liu’s source notes

> - Adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)).
>   What I changed: it deletes before it restyles; it fixes the words first, then the layout, then the style; the signs
>   are grouped by the step that fixes them, with newer ones added; the colours are rebuilt in OKLCH, with status colours
>   from the page's palette; the font list became a way to choose type; motion uses charles-ux-animation's values, with
>   nothing playing on page load; the right-to-left rules are shorter; and I added the concept checks, the moment tree
>   and the fields. I left out the story video and its scripts. Like the original, this skill is under
>   [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
> - My own ideas, with inspiration from Emil Kowalski's unslop design skill ([aiforui.dev](https://aiforui.dev)), Josh
>   Puckett's [Interface Craft](https://www.interfacecraft.dev), Nate Parrott on
>   [Behind the Craft](https://www.youtube.com/watch?v=604T-74s3KE), Contra Labs'
>   [Frontier Design Benchmark](https://contralabs.com/frontierdesign), Ayush Soni's
>   [design slop indicators](https://x.com/ayushsoni_io/status/2115322579187867898), gokhan's
>   [How to unslop your UI](https://x.com/gkurttech/status/2136014514784989589) videos, Diego Haz's
>   [nested corners](https://x.com/diegohaz/status/2127073853612462480) video, [Impeccable](https://impeccable.style),
>   Anthropic's [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) skill and
>   [Graphite's study](https://graphite.io/research/ai-tells-opus-5-5-update) of the words Claude overuses.
