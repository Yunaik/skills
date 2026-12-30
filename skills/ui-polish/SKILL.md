---
name: ui-polish
description: "Check a working interface for layout shifts, missing feedback, focus problems and motion glitches. Use ui-motion to design an animation and ui-redesign to change the visual direction."
license: MIT
---

# UI polish

Capture the interaction at its real size. Exercise failures and interruptions. Check focus, hit areas and reduced motion. Report the weakest behaviour with a reproduction, measured evidence and a proposed fix.

For a review, leave the project unchanged. Respect the user’s scope, approved design rules and accessibility requirements. Treat stylistic thresholds as suggestions. Report any checks you could not run.

Read [the procedure](GUIDE.md) for the applicable steps. Paths start at this skill’s directory. Follow the limits above throughout. Other skills mentioned in the procedure are optional.

Use Node.js 22.12 or later and Chrome for captures. Run `npm ci --prefix scripts` inside the installed skill. Recording analysis also uses FFmpeg.

## Attribution

Adapted by Yunaik from [charles-polish](https://github.com/LemonFace0309/charles-skills/tree/b909ba23f47edd0073098d5b24149350d65cff03/skills/design/charles-polish) by Charles Liu. [License](LICENSE).
