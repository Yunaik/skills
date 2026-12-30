# Contributing

Keep each skill installable on its own. Match its directory to the name in SKILL.md. Include a task description, a human-readable example, a license and source credits. Keep project names and private paths out of examples. Use fictional or explicitly cleared inputs.

## Run checks

Use Node.js 24 and Python 3.13. Full browser tests use Google Chrome and FFmpeg. Set CHROME_PATH if Chrome is outside the standard location. Run from the repository root in an isolated checkout.

```sh
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r test/requirements.txt
npm ci --ignore-scripts
npm run check
npm test
```

The catalogue check parses skill metadata and checks local references and evaluation folders. The tests exercise selected helpers, the catalogue and the redesign tools. CI runs the portable subset. Report skipped checks separately.

## Check a model response

Each skill has examples that should select it, examples that should select another task or no skill, and a task with grading criteria. These are evaluation inputs. Automated checks do not grade model responses.

1. List cases with `node scripts/eval.mjs subscription-analytics`.
2. Print the task with `node scripts/eval.mjs subscription-analytics outcome-unfinished-trials`. Supply only the prompt and indicated fixtures to a fresh session.
3. Run the same task in a separate session without the skill. Keep model version and tools fixed. Record the outputs before viewing the rubric.
4. Print the grading criteria with `node scripts/eval.mjs subscription-analytics outcome-unfinished-trials --rubric`. Compare both answers and report the evidence and any cost. Keep raw session material private.

## Submit a change

Describe the task, include an example and state what you ran. For imports, record the upstream revision and the applicable license in ATTRIBUTION.md. Keep licenses inside the skill directory. Check both individual and full installations in disposable projects before release.
