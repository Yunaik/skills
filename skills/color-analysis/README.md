# Colour analysis

Measure contrast and colour relationships on a screen, image or palette. Suggest specific colour changes.

## Install

```sh
npx skills add Yunaik/skills --skill color-analysis
```

## Try it

> Check whether the form labels are readable against the actual background.

Sample rendered foregrounds and backgrounds, including opacity. Report contrast ratios separately from aesthetic preferences. Show exact proposed colours and verify them against each affected surface.

## Requirements

Use Python 3 with NumPy and Pillow. Automatic image text recognition uses macOS Vision. Other systems can measure supplied text colours or browser samples.

## Credits

Adapted by Yunaik from [charles-color-analysis](https://github.com/LemonFace0309/charles-skills/tree/b909ba23f47edd0073098d5b24149350d65cff03/skills/design/charles-color-analysis) by Charles Liu. [License](LICENSE).
