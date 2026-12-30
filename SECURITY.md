# Security

Report suspected disclosures or unsafe tool behaviour privately through [GitHub vulnerability reporting](https://github.com/Yunaik/skills/security/advisories/new) when available. If GitHub does not offer a private report, open a public issue requesting a private contact channel. Omit sensitive details. Include the affected skill and revision in the private report.

## Running tools

1. Inspect the selected skill and its scripts before use. Run untrusted projects in isolation without personal credentials. The skills execute with the permissions of your agent.
2. Keep reviews local. Inspect recordings for personal details, notifications and credentials before sharing. Obtain consent for the exact destination and files.
3. Provide provider keys through the environment only for authorised tasks. The image helpers require `--allow-paid` for generation, edits or cutouts. Reference searches that can send a picture require `--allow-upload`. The lesson builder sends text to fal.ai only with `--tts kokoro`.
4. Check provider terms and estimated costs first. The command flags record intent. They do not enforce a spending limit. Browser searches, fonts and remote URLs can make network requests even without a paid feature.
5. For analytics, use a redacted export or read-only credentials. Exclude customer identifiers from public reports.
