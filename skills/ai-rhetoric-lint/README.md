# AI rhetoric lint

Review prose for formulaic rhetoric, vague claims and inflated language. Cite each hit and propose a factual rewrite.

## Install

```sh
npx skills add Yunaik/skills --skill ai-rhetoric-lint
```

## Try it

> Lint this README and give each finding a location, rule and rewrite.

Check headings first. Review each sentence against the rules. Quote the affected text and check each proposed edit against the evidence. If a fact is missing, name it. Save the report outside the project.

For example, “Lin was associated with the tests” leaves Lin’s role unclear. Use “Lin ran the tests” only if the evidence names Lin as the tester. Otherwise ask what Lin did.

## Requirements

Supply the text or a readable document. Save the report in a scratch directory.

## Credits

Written by Yunaik. Adapted from the [AGTAI version](https://github.com/agtai/skills/blob/3d064c7ca38cab24c057b9db7cecfa1b5e712933/ai-rhetoric-lint/SKILL.md). [License](LICENSE).

The checks for vague relationships, appeals to publicity, generic forecasts, chatbot boilerplate and empty caveats draw on [Wikipedia contributors’ field guide](https://en.wikipedia.org/w/index.php?title=Wikipedia:Signs_of_AI_writing&oldid=1393990439) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). The guide also informed the rules for attribution, inflated claims and lists of three. The wording and examples are original to this skill.
