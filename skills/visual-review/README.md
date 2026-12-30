# Visual review

Build a local review page with numbered changes, recordings and decisions for the requester.

## Install

```sh
npx skills add Yunaik/skills --skill visual-review
```

## Try it

> Show the settings changes on a review page with one clip per change.

Map each request to an observed result or an explicit gap. Use test accounts and redact private content. Build and inspect the local page. Share externally only with explicit permission for the destination and material.

## Requirements

Use Node.js 22 and FFmpeg. For browser recordings, install Chrome and run `npm ci --prefix scripts` inside the installed skill. Device recordings need the appropriate simulator or device.

## Credits

Adapted by Yunaik from [charles-review-artifact](https://github.com/LemonFace0309/charles-skills/tree/b909ba23f47edd0073098d5b24149350d65cff03/skills/qol/charles-review-artifact) by Charles Liu. [License](LICENSE).

### Charles Liu’s source notes

> My own ideas, with inspiration from Emil Kowalski's writing skills ([aiforui.dev](https://aiforui.dev)).
