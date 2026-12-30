---
name: color-analysis
description: "Measure contrast and colour relationships on a screen, image or palette. Suggest specific colour changes. Use style-extraction to describe an entire visual style."
license: MIT
---

# Colour analysis

Sample rendered foregrounds and backgrounds, including opacity. Report contrast ratios separately from aesthetic preferences. Show exact proposed colours and verify them against each affected surface.

For a review, leave the project unchanged. Respect the user’s scope, approved design rules and accessibility requirements. Treat stylistic thresholds as suggestions. Report any checks you could not run.

Read [the procedure](GUIDE.md) for the applicable steps. Paths start at this skill’s directory. Follow the limits above throughout. Other skills mentioned in the procedure are optional.

Use Python 3 with NumPy and Pillow. Automatic image text recognition uses macOS Vision. Other systems can measure supplied text colours or browser samples.

## Attribution

Adapted by Yunaik from [charles-color-analysis](https://github.com/LemonFace0309/charles-skills/tree/b909ba23f47edd0073098d5b24149350d65cff03/skills/design/charles-color-analysis) by Charles Liu. [License](LICENSE).
