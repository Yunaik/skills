---
name: html-slides
description: Create or revise a self-contained HTML slide deck for a talk, technical review or reading handout. Use for browser presentations, template selection, slide previews and PDF exports from these decks.
license: MIT
---

# HTML slides

Deliver a local HTML file that opens offline. Resolve the links below from this skill directory. Keep the installed templates intact.

## Let the user choose

For a new deck with no requested style, share the [offline gallery](assets/templates/index.html) as a clickable local file before building the slides. If the installed path is private to the agent, copy just the gallery to the output directory. Ask the user to preview the covers and reply with a template name or paste the instruction from Copy for chat. Wait for their choice in an interactive session. A click inside the offline gallery does not send a chat message.

Use a named template or supplied design immediately. Preserve the style when revising an existing deck. If the user delegates the choice, requests immediate output or cannot respond, pick a suitable template from the table and state the choice. Use the general viewer for a custom style.

## Start with the argument

Identify the audience, decision and evidence from the request. Ask only for missing information that would change the deck. For a live talk, limit each slide to one point with a visual the speaker can explain. For an asynchronous review, include the assumptions and enough evidence to assess the conclusion.

Draft the titles in order. Each title states a claim in one sentence and fits on two lines. Lead with the answer. Follow it with evidence, then name the open question or next decision. Label estimates, fictional examples and missing evidence explicitly.

## Choose a template

Copy the selected five-slide HTML deck from the table below. Each deck has its original color scheme and two alternatives, Paper and Night.

| Use case | Templates |
| --- | --- |
| Business | [Harbor](assets/templates/01-harbor.html) for quarterly review, [Flour](assets/templates/02-flour.html) for pricing review, [Tempo](assets/templates/03-tempo.html) for staff planning, [District](assets/templates/04-district.html) for site selection |
| Pitch | [Refill](assets/templates/05-refill.html) for seed pitch, [Orbit](assets/templates/06-orbit.html) for technology pitch, [Encore](assets/templates/07-encore.html) for venue partnership, [Kiln](assets/templates/08-kiln.html) for circular design pitch |
| Research | [Sounding](assets/templates/09-sounding.html) for coastal survey, [Nocturne](assets/templates/10-nocturne.html) for field study, [Spectrum](assets/templates/11-spectrum.html) for lab report, [Canopy](assets/templates/12-canopy.html) for ecology briefing |
| Education | [Slice](assets/templates/13-slice.html) for math lesson, [Typecase](assets/templates/14-typecase.html) for typography class, [Switch](assets/templates/15-switch.html) for engineering lesson, [Lunar](assets/templates/16-lunar.html) for astronomy seminar |
| Creative | [Afterlight](assets/templates/17-afterlight.html) for film treatment, [Selvedge](assets/templates/18-selvedge.html) for textile collection, [Arcade](assets/templates/19-arcade.html) for exhibition plan, [Ridgeline](assets/templates/20-ridgeline.html) for photobook proposal |

Keep the selected layout and replace its example text and inline illustrations. Check diagrams, tables, captions and the phone transcript after every change. In these templates, set each bar’s `--v` to its percentage of the chart maximum. Edit the HTML deck directly. The gallery previews contain the original examples.

## Choose a general theme

For a general briefing, start with [the offline viewer](assets/viewer.html). Switch between Draft, Field and Relay to compare the same slides. Set `data-skin` on `#stage` to `draft`, `field` or `relay` for the opening theme. Use the single-theme links below only when the user requests compact controls.

| Single-theme copy | Suitable material | Visual choices |
| --- | --- | --- |
| [Draft](assets/draft.html) | Technical briefings and engineering decisions | Blue line drawings, measured bars and horizontal rows |
| [Field](assets/field.html) | Research reports and longer explanations | Serif headings, cream paper and green figures |
| [Relay](assets/relay.html) | Product talks and announcements | Large figures, black type and yellow accents |

Use Draft as the default general theme for technical work. When comparing styles, show the same claim in each one. Open the selected HTML in a browser to inspect it. Edit the CSS and markup for the selected layouts.

## Build the deck

1. Copy the selected HTML into the output directory under a descriptive name. When revising a deck, preserve a copy of the input. Keep each slide’s review fields with its section when moving slides. Clear `data-note`, `data-comment`, `data-reply` and `data-posted` on any section you duplicate.
2. Keep the 1920 × 1080 stage and its uniform scaling. Inside `#stage`, reuse the cover, comparison chart, process diagram, evidence table or decision layout. Duplicate complete `section.slide` elements as needed. Give the first slide the sole `active` class. The viewer fills in `data-number` labels. Set the title, language, footers and unique SVG identifiers.
3. Replace the sample figures, labels and prose. In the general viewer, remove all three `data-art` drawings, including hidden ones. Use one `.art` block for shared art or one per theme with matching `data-art` values. Keep `data-edit` on editable text and `data-ref` on the printed source line. A general viewer bar uses `--pct` for its length. Recalculate it as 100 times the value divided by the common maximum. Update the tick marks in Draft if the unit changes. Editing the label alone leaves the graphic unchanged.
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
