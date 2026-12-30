---
name: visual-review
description: "Build a local review page with numbered changes, recordings and decisions for the requester. Use this for reviewing visible work. Code review requires examining the implementation."
license: MIT
---

# Visual review

Map each request to an observed result or an explicit gap. Use test accounts and redact private content. Build and inspect the local page. Share externally only with explicit permission for the destination and material.

Keep work local by default. Obtain explicit permission for account access, uploads, paid requests and publication. Confirm the inputs, destination and budget before using external services. Use local alternatives when permission is absent.

Read [the procedure](GUIDE.md) for the applicable steps. Paths start at this skill’s directory. Follow the limits above throughout. Other skills mentioned in the procedure are optional.

Use Node.js 22 and FFmpeg. For browser recordings, install Chrome and run `npm ci --prefix scripts` inside the installed skill. Device recordings need the appropriate simulator or device.

## Attribution

Adapted by Yunaik from [charles-review-artifact](https://github.com/LemonFace0309/charles-skills/tree/b909ba23f47edd0073098d5b24149350d65cff03/skills/qol/charles-review-artifact) by Charles Liu. [License](LICENSE).
