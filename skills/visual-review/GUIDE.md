# Review artifact

Put decisions first. Number each requested change and show what the app actually does. Mark missing evidence.

Use a project-specific scratch folder outside version control for raw recordings, selected media and review.json. Use the same folder for revisions.

## 1. Scope

```
Did they say what to include ("the onboarding work", "since Tuesday", "3 to 5")?
├── Yes → exactly that.
└── No → Is there a review of this project in the selected scratch folder?
    ├── Yes, of this same work, and they're answering it → a new round on that page (step 7).
    ├── Yes, of earlier work → everything after its review.json `head`, uncommitted changes included, on a new page.
    └── No → everything this session changed.
```

Take the asks from their own messages in this conversation (and its summary, if it was compacted), and the changes from
`git log --stat <from>..HEAD` and `git status`. Why both: the asks are what they check against; the diff catches work
nobody mentioned.

## 2. Items

- One item per thing they asked for, titled the way they'd name it. If they numbered their asks, keep their numbers.
  Why: they check the page against their own list and answer by number.
- Every ask gets an item, including what wasn't done. Why: a missing ask reads as done.
- Work they didn't ask for gets an item marked `extra`. Why: they can't keep or undo what they never see.
- Refactors, tests, renames and dependencies are never items unless asked for; the commit list covers them. Why: they
  review what the product does, not the code.
- Without their numbers, order by screen, the way someone moves through the app, extras last. Past 6 items, give each a
  `group` named after its screen.

| status | when | its `note` says |
| --- | --- | --- |
| `done` | it does what they asked | nothing |
| `differs` | it does it another way | how, and why |
| `partial` | part of it works | what's missing |
| `not-done` | not done, or reverted | why |
| `extra` | they didn't ask | why it was needed |

## 3. What each item shows

```
Does the change show on a screen?
├── No (an API, a script, data, a fix with no visible effect)
│   → `proof`: how you checked it and what happened, one line. Or `code`: the command and at most 12 lines of output.
└── Yes → Does seeing it take time or steps (typing, tapping, a transition, loading, scrolling, a timer)?
    ├── Yes → a recording: one take of those steps at real speed.
    └── No (copy, colour, spacing, layout, an icon, an empty or error state) → a screenshot.

Is the difference subtle (spacing, colour, copy, timing, how a motion feels)?
├── No (something new, or an obvious fix) → After only.
└── Yes → Before and After: same steps, same size, same crop. Where does the old version run?
    ├── It's live and this work isn't → record Before from the live site.
    ├── From a worktree of the starting commit, within 5 minutes → `git worktree add <scratch>/before <from>`,
    │   run it there on another port, remove the worktree after. Never stash or check out in their working tree:
    │   it can lose uncommitted work and break a running server.
    └── Neither → After alone; say why in `limits`.
```

Every recording and screenshot:

- **The real app on its real code paths, never a mockup or a re-creation.** If part of it can't run here (missing keys,
  a backend out of reach), show what runs, prove the rest, and name what wasn't shown in `limits`. Why: the page claims
  the change works, and a mockup can't back that.
- **The size they use it at:** a phone app on its simulator or emulator; a website at 390×844 if it's used on phones,
  1440×900 if it's used on a laptop, both only when the change is about how the layout adapts.
- **Test data, never their accounts, emails, keys or private content.** Why: the page is a link, and links get shared.
- **One flow per clip, 3 to 15 seconds:** start within 0.5 s of the first action, end 1 s after the result settles.
  Why: clips loop as they scroll into view; a slow start hides the change, and the result must sit long enough to read.
- **A change smaller than a quarter of the screen gets a close-up:** cut the recording twice, `media/<n>` with
  `--crop` and `media/<n>-whole` without, and set `whole`. Why: a phone clip shows about 300 px wide on the page, and a
  12 px change disappears at that size.

## 4. Record

| What | How | Read first |
| --- | --- | --- |
| Website | `node scripts/web.mjs <url> raw/<n>.mp4 --steps raw/<n>.mjs` (`.png` for a still) | [Web](references/recording.md#web) |
| iOS app | `scripts/rec.sh start ios raw/<n>.mp4`, drive the app, `scripts/rec.sh stop raw/<n>.mp4` | [iOS](references/recording.md#ios) |
| Android app | the same with `android` | [Android](references/recording.md#android) |
| Mac app, CLI, anything else | | [Anything else](references/recording.md#anything-else) |

Read the platform's section the first time you record it in a session.

## 5. Cut and check

Run every recording and screenshot through `node scripts/clip.mjs raw/<file> media/<name> [--from s] [--to s] [--crop
x,y,w,h]`. Name files `<n>`, `<n>-before`, `<n>-after` and `<n>-whole`. A recording gives `<name>.mp4`, its poster
`<name>.jpg` and `<name>.sheet.jpg`: 12 frames with their times.

Read every sheet before using its clip. You can't watch a video; the sheet is how you see it. Read only the sheets,
never individual frames. Check that:

- the change is visible, and the last frames show the result;
- nothing is blank, loading or half-drawn at the start;
- no personal data, dev overlay, error badge or debug menu shows anywhere;
- the poster shows the result. If the clip ends where it began (an undo, a toggle back), pass `--poster <s>` with the
  time of a frame that shows the change.

Anything off: fix the steps, record again, cut again. Never publish a clip whose sheet you haven't read.

## 6. Write review.json and build

```json
{
  "title": "Adding and deleting errands now show what happened",
  "project": "Errands",
  "meta": "Web app at iPhone size",
  "commits": { "repo": "/path/to/checkout", "from": "a1b2c3d" },
  "items": [
    { "title": "Adding an errand", "status": "done", "ask": "Show that adding worked, and clear the box after",
      "now": "Add reads “Adding…” while it saves, then the errand slides in at the top and the box empties.",
      "media": [{ "src": "media/1-before.mp4", "label": "Before" }, { "src": "media/1-after.mp4", "label": "After" }],
      "steps": "Type “Return library books”, tap Add" },
    { "title": "Deleting an errand", "status": "differs", "ask": "Ask before deleting an errand",
      "now": "Delete removes it at once and offers Undo for 4 seconds.",
      "note": "Undo instead of a confirm: one tap instead of two, and nothing is lost.",
      "decision": { "q": "Keep Undo, or ask first?", "options": ["Keep Undo", "Ask “Delete this errand?” first"], "pick": "A" },
      "media": [{ "src": "media/2.mp4", "whole": "media/2-whole.mp4" }] },
    { "title": "Errands survive a reload", "status": "done", "ask": "Don't lose my list when I refresh",
      "now": "The list saves in the browser after every change.",
      "proof": "Added an errand and reloaded: it was still there (`reload.test.mjs` passes)." }
  ],
  "todo": ["Nothing is deployed yet: say when to ship it."],
  "limits": ["Not checked in Safari: recorded in Chrome at iPhone size."]
}
```

| Field | Rule | Why |
| --- | --- | --- |
| `title` | What was done, in their terms, under 12 words. Never "Review of…" | It names the page in their artifact list |
| item `title` | The thing, as they'd name it, under 8 words | It's what the number stands for |
| `ask` | Their own words, cut to the request, under 18 words | They judge the item against what they said |
| `now` | What they'd see it do now: one sentence, under 30 words, no file, component or code names | They review behaviour |
| `steps` | What the clip does, under 12 words | So they can repeat it |
| `decision` | Only when the work waits on their choice or would otherwise be redone: a question, 2 to 4 options, your `pick`. At most 5 a page | It's the one thing they must answer |
| `todo` | What only they can do: approve a deploy, add a key, try it on their phone | So nothing waits on them unseen |
| `limits` | What wasn't shown or checked: browsers, devices, real accounts | So "shown working" isn't read as "checked everywhere" |
| `label` | "Before", "After", or the state shown ("Dark", "Empty") | |
| `commits` | `repo` and `from`, the commit the review starts after | The page lists the commits, and `head` starts the next review |

Then `node scripts/build.mjs <folder>/review.json`. It numbers the items, checks every field and file, writes
`index.html` and prints the files to publish. Fix every error, and every warning unless it's wrong for this page.

- Edit review.json and regenerate the page. Check the result at desktop and phone widths.
- Never add comment boxes, forms or a database. Why: they answer in chat by number, which is faster than a form, and
  you read it straight away.

## 7. Deliver the review

Share the local path, tally and unresolved choices. Publish or replace a hosted copy only when the user explicitly authorises the destination and material. Keep item numbers stable in review.json. Record changes again and run `build.mjs --round` after a revision.
