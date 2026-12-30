# HTML slides

Create an editable HTML presentation that opens offline. Browse [20 templates](assets/templates/index.html) for business reviews, pitches, research, lessons and creative proposals. Each deck includes five editable slides.

## Choose a template

Download [the offline gallery](assets/templates/index.html) and open it in your browser. On GitHub, use the Download raw file button. The gallery works as a single file.

1. Filter by use case and select a cover. Use the thumbnails or arrow keys to view all five slides.
2. Choose **Use** followed by the template name. Choose **Copy for chat** and paste the instruction into your conversation. The gallery keeps your choice in the current tab.
3. To edit the example yourself, choose **Open editor** or **Download HTML**. Export a review draft before closing the editor.

## Try it

> Turn our route study into a five-slide technical briefing. Compare a 22-minute ride with a 14-minute estimate. Show the effect of a three-minute queue. Label the numbers as fictional. Return a local HTML file and a PDF.

Open [the general viewer](assets/viewer.html) in a browser. Switch themes to see the same fictional study in three styles. Edits and notes stay with each slide. On phones, read the current slide below the thumbnails. See the [authoring instructions](SKILL.md) to replace the examples.

## Browser controls

| Control | Result |
| --- | --- |
| Thumbnails, arrow keys or arrow buttons | Move between slides. Home and End jump to the first and last slides. |
| Present | Hide the editing controls and notes. Press Escape or choose Exit to return. |
| Notes or N | Write a speaker note. Choose Add comment to open a reply field. Comments stay local. |
| Edit text or E | Edit slide text. Press Escape to leave the field. Chart labels and bar lengths require separate edits. |
| Export → Review draft or Ctrl/Cmd+S | Download HTML with edits, notes, comments and replies. |
| Export → Slides only | Download HTML without the built-in review fields. Printed references remain. |
| Export → PDF | Open the print dialog. Select Save as PDF and disable browser headers and footers. |

Save a review draft before closing the tab. Review the audience copy before sharing. Text and images placed on the slides remain visible.

The single-theme copies of [Draft](assets/draft.html), [Field](assets/field.html) and [Relay](assets/relay.html) put the export buttons in Notes.

## Credits

Yunaik publishes the templates and browser controls in this collection. The fixed-stage design draws on [Frontend Slides by Zara Zhang](https://github.com/zarazhangrui/frontend-slides). The 20 templates each have a custom palette plus Paper and Night. The general viewer has three additional themes. Both MIT notices appear in [LICENSE](LICENSE).

## Update the gallery

Edit the numbered HTML files under `assets/templates/`. Run `node scripts/refresh-slide-gallery.mjs` from the repository root to refresh the embedded copies in `index.html`. Run `node --test test/html-slides.test.mjs` with Chrome to compare each download with its source.
