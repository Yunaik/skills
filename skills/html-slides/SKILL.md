---
name: html-slides
description: Create or revise a self-contained HTML slide deck for a talk, technical review or reading handout. Use for browser presentations, slide layout previews and PDF exports from these decks.
license: MIT
---

# HTML slides

Deliver a local HTML file that opens offline. Resolve the links below from this skill directory. Keep the installed templates intact.

## Start with the argument

Identify the audience, decision and evidence from the request. Ask only for missing information that would change the deck. For a live talk, limit each slide to one point with a visual the speaker can explain. For an asynchronous review, include the assumptions and enough evidence to assess the conclusion.

Draft the titles in order. Each title states a claim in one sentence and fits on two lines. Lead with the answer. Follow it with evidence, then name the open question or next decision. Label estimates, fictional examples and missing evidence explicitly.

## Choose a theme

Start with [the offline viewer](assets/viewer.html). Switch between Draft, Field and Relay to compare the same slides. Set `data-skin` on `#stage` to `draft`, `field` or `relay` for the opening theme. Use the single-theme links below only when the user requests compact controls.

| Single-theme copy | Suitable material | Visual choices |
| --- | --- | --- |
| [Draft](assets/draft.html) | Technical briefings and engineering decisions | Blue line drawings, measured bars and horizontal rows |
| [Field](assets/field.html) | Research reports and longer explanations | Serif headings, cream paper and green figures |
| [Relay](assets/relay.html) | Product talks and announcements | Large figures, black type and yellow accents |

Respect any requested style. Otherwise start with Draft for technical work. When comparing styles, show the same claim in each one. Open the selected HTML in a browser to inspect it. Edit the CSS and markup for the selected layouts.

## Build the deck

1. Copy the viewer HTML into the output directory under a descriptive name. When revising a deck, preserve a copy of the input. Keep each slide’s review fields with its section when moving slides. Clear `data-note`, `data-comment`, `data-reply` and `data-posted` on any section you duplicate.
2. Keep the 1920 × 1080 stage and its uniform scaling. Inside `#stage`, reuse the cover, comparison chart, process diagram, evidence table or decision layout. Duplicate complete `section.slide` elements as needed. Give the first slide the sole `active` class. The viewer fills in `data-number` labels. Set the title, language, footers and unique SVG identifiers.
3. Replace the sample figures, labels and prose. Remove all three `data-art` drawings, including hidden ones. Use one `.art` block for shared art or one per theme with matching `data-art` values. Keep `data-edit` on editable text and `data-ref` on the printed source line. A bar uses `--pct` for its length. Recalculate it as 100 times the value divided by the common maximum. Update the tick marks in Draft if the unit changes. Editing the label alone leaves the graphic unchanged.
4. Place the source beside each factual claim. For a web source, include the exact link and an inline capture of the passage if available. Use a separate link beside the editable reference field. Editing a reference replaces its text. For user-supplied figures, identify the input and explain any calculation. Report inaccessible sources and missing captures. Never invent them.
5. Inline images, styles and scripts. Use local font fallbacks. Keep the browser controls and print rules intact. Preserve supplied credits and check asset permissions before distributing the deck.

## Verify the result

- Open the actual output offline. Read the titles together and check every chart against its labels. Search for unrelated sample text and leftover artwork.
- Navigate with the arrows and on-screen controls. Check the first and last slides, edit a title, move away and return. Check edits and notes across themes. Test Present, Escape and reduced motion.
- Inspect every slide at 1280 × 720 and a phone viewport. Check for overlap, clipped text and unreadable labels. Read the phone transcript below the viewer. Keep the aspect ratio fixed. Split a crowded slide or shorten the copy.
- Check print preview for one page per slide, including inactive slides. Check that the notes, comments and controls stay outside the printout. For PDF output, choose Export → PDF and select Save as PDF. Disable browser headers and footers.
- For a working copy, choose Export → Review draft. It includes review text. For distribution, choose Export → Slides only and reopen the download in a fresh browser profile. Confirm the printed references remain. Check the HTML for private material in slide text, links, images and comments. Slides only clears the built-in note, comment and reply fields. Check other HTML separately before sharing.

In the compact single-theme copies, edit page numbers manually. Open Notes for Draft, Slides only and Export PDF.

Return the requested local files and state any checks that could not run. Keep drafts and review exports separate from audience copies.
