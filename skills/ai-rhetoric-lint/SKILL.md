---
name: ai-rhetoric-lint
description: "Lint prose for rhetorical tricks, em dashes, vague language, unsupported claims, exaggerated consensus, repetitive lists and chatbot boilerplate. Report each hit with a factual rewrite or a request for missing evidence. Use when asked to lint, check, review or de-AI-ify prose for rhetoric, tone or register, and before delivering polished AI-drafted documents, reports, READMEs, PR descriptions, emails, slides, headings or pasted paragraphs."
license: MIT
---

# Rhetoric Lint

Check prose for the structures and register violations below. Flag paraphrases that use the same rhetorical device. Follow the report format for every hit.

Use a flat, factual tone. Put the evidence near the claim. These rules assess writing quality. Never infer authorship from a hit.

## Inputs

Accept any text: a file (markdown, HTML, docx, a deck), a diff, or pasted prose. When the text has headings or titles, extract them and lint them first as a sequence, since heading-level devices are most visible read in a list. Then lint body paragraphs, captions, and callouts in order.

## Banned structures

1. ANTITHESIS: a negated clause paired with an affirmed one. Shapes include "not X but Y", "X, not Y", "is not A; it is B".
   - Hit: "The only permitted format is not JSON. It is CSV."
   - Rewrite: "CSV is the only permitted format."
2. TRAILING-REVEAL: the writer delays the main point until the final clause, often after ", and", ", which", or a dash.
   - Hit: "The printer can collate 40 pages, and the manual never mentions it"
   - Rewrite: "The manual omits the printer’s 40-page collation feature"
3. TRIAD: flag a three-part list when the third item adds a rhetorical twist or when the items repeat one idea to suggest breadth. Keep three distinct facts, even if they share the same grammar.
   - Hit: "The parser reads CSV, writes JSON, and the surprise is that it even checks dates"
   - Rewrite: "The parser checks dates. It reads CSV and writes JSON."
   - Hit: "The report is short, brief and concise"
   - Rewrite: "The report is short." Keep "The parser reads CSV, JSON and XML."
4. MIRRORED: a phrase folded back on itself for effect.
   - Hit: "Three stages are shipped, two are open, and the two that are open are the research"
   - Rewrite: "Three of five stages have shipped. The two open stages concern research."
5. PARTICIPLE: a trailing "-ing" clause bolted onto a finished sentence to assert significance ("highlighting", "reflecting", "underscoring", "ensuring", "showcasing", "fostering"). The clause claims a meaning the sentence never established.
   - Hit: "The palette uses blue, green, and gold, reflecting the community's deep connection to the land"
   - Rewrite: "The palette uses blue, green, and gold." Mark the interpretation as needing a source.
6. ABSTRACT-CAUSALITY: an abstract category or tidy count uses a broad causal verb to claim a praised outcome. The mechanism and observable result remain unnamed. Common subjects include decisions, pillars, capabilities, principles, and factors; common outcomes include coherent, seamless, compelling, robust, and effective.
   - Hit: "Four product decisions make the Atlas experience coherent"
   - Rewrite: Needs evidence. Name the four decisions and describe their observable effects.
   - Hit: "Four pillars drive quality: tests, backups, logs and support"
   - Rewrite: "The four items are tests, backups, logs and support." The quality claim needs a measure and a result.
   A count and category labels alone establish no result. Put the count in the section label. State the finding in the title when the evidence permits one.
7. META-CATALOGUE: an abstract source such as "the literature", "research", "the field", or "the framework" takes a broad organising verb and a list of generic categories. The sentence announces coverage and supplies no substantive finding.
   - Hit: "Survey literature defines the object, its boundaries, its taxonomies, and the questions that remain open"
   - Rewrite: Needs evidence. Name a survey and state one finding.

## Relationships, evidence and boilerplate

1. VAGUE-LINK: flag a link that leaves the role or relationship unclear. If the test log names Lin as the tester, rewrite "Lin was associated with the tests" as "Lin ran the tests." Otherwise request the role. Keep measured associations and preserve the distinction between correlation and cause.
2. SOURCE-LIST: flag mentions of publications, citations or endorsements used as proof of importance. For "Three journals covered the launch, proving its importance", keep "Three journals covered the launch" if coverage matters. Otherwise report a documented finding or delete the sentence. Keep bibliographies and requested coverage summaries.
3. EMPTY-OUTLOOK: flag generic conclusions that predict success without evidence. Delete "Despite the challenges, the future looks bright." Keep documented obstacles and plans. Preserve any conditions on a forecast.
4. CHAT-RESIDUE: flag assistant greetings, offers of further help, self-praise and drafting instructions left in finished prose. Delete "Here is the revised report you requested." Keep quoted dialogue and instructions intended for the reader.
5. EMPTY-HEDGE: flag caveats that identify no specific uncertainty. Delete "Some information may be incomplete." Keep "The log gives no cause for the two failures." If the limitation matters but the evidence is missing, request the missing detail.

## Register rules

- SO-CLAUSE: a conclusion tacked onto a statement with a comma and "so": "the judge drifts under optimisation, so the comparison costs more". The connective asserts the reasoning the sentence never shows, and it is the trailing-reveal shape with a different joint. Write two sentences, or state the conclusion first and give the reason after it: "The comparison costs more once the judge drifts." A sentence opening with "So" is the same move and counts here. "So that" introducing a purpose ("indexed so that one query returns the answer") is not a hit.
- EM-DASH: em dashes are banned everywhere. Use commas, colons, semicolons, or parentheses.
- COPULA: an elaborate verb standing in for "is" or "has": "serves as", "stands as", "boasts", "features", "offers", "represents". "Gallery 825 serves as the exhibition space" becomes "Gallery 825 is the exhibition space".
- WEASEL: flag unnamed authorities and claims of consensus that exceed the sources. If Lin alone reported a speedup, rewrite "Researchers agree the importer is faster" as "Lin reported a speedup." Name the source and preserve the scope of the observation. Request a source if none is available.
- PUFFERY: flag promotional praise and unsupported claims of historical importance, broader trends or influence on a debate. For "The launch reshaped the industry debate", request evidence of who changed their position and how. Keep checkable facts. "Nestled in the breathtaking Gonder region, the town boasts a rich heritage" becomes "The town is in the Gonder region."
- CARRY: ban figurative uses of "carry", "carries" and "carrying" for meaning, weight or content, including inside these rules. Use "shows", "proves", "states", "includes" or "has" as the evidence permits. Literal transport ("the pipe carries water") is fine.
- OWN: ban "own", "owns", "owned" and "owning" as verbs for architectural responsibility. State the permission, stored object, enforced boundary or lifecycle operation. For "The memory plane owns durable state", ask which component can write which records. Claim exclusive access only if the evidence establishes it.
- BROAD-VERB: flag verbs such as "manages", "handles", "supports", "enables", "powers", "drives", "governs", "orchestrates", "processes", "maintains", and "ensures" when the sentence omits the observable operation. For "The runtime manages memory", request the operation and when it runs. "Compiles" requires a defined transformation with named inputs and outputs.
- GENERIC-NOUN: flag nouns such as "state", "context", "action", "memory", "data", "policy", "workflow", "capability", "platform", "layer", and "plane" when their contents or boundaries remain unnamed. For "The platform processes context for every action", request the records and the rule for selecting them. A precise definition earlier in the same section can supply the scope.
- UNGROUNDED-ADJECTIVE: flag adjectives such as "durable", "relevant", "secure", "scalable", "robust", "efficient", "dynamic", "unified", "real-time", "personalized", and "comprehensive" when the text supplies no verification condition. For "The service provides durable state", ask which records survive a restart and what the restart test showed.
- A colon may scope a heading ("Proposal 1: a learned memory write policy"). A colon that stages a reveal counts as TRAILING-REVEAL.
- SPLIT-POINT: use one sentence per heading or title. Use at most two factual clauses joined by a comma or a conjunction. Rewrite a title with a semicolon as one claim. Tag a setup and payoff under the matching structure.
- REGISTER: the catch-all tag. Monotone test: read the sentence flat, with no pauses. A sentence that only works performed is a hit even when none of the listed structures matches exactly.

## Soft signals

- VOCAB: treat these words as low-confidence signals when several appear in one paragraph: delve, underscore, showcase, testament, pivotal, crucial, vibrant, intricate, fostering, garner, interplay, enduring, canon and canonical as status claims, tapestry and landscape as abstract nouns, align with. Keep technical terms such as "canonical URL". Ignore isolated words. Reread each flagged paragraph for structural problems and report VOCAB once per paragraph, separately from violations.

## Detection method

Check the meaning and structure of each sentence against the surrounding paragraph and the supplied evidence. Read conclusions in light of the preceding section. Check whether each named source actually justifies the scope of the claim. Mark unavailable evidence as unverified.

Find the main point even when the wording differs from an example. TRAILING-REVEAL can use any connective. ANTITHESIS can omit the word "not". In architecture prose, check the operation, the objects it affects and the verification condition. A word alone cannot establish BROAD-VERB, GENERIC-NOUN or UNGROUNDED-ADJECTIVE. Keep measured results such as "Three of five services exceed 200 ms."

When several rules apply to one passage, report the dominant rule once and mention the others in the same entry.

## Check every rewrite

FACT-PRESERVATION: compare the proposed edit with the input and supplied evidence before reporting it. Preserve facts, quantities, units, attribution, scope, negation and uncertainty. Never invent a role, cause, example, measurement or source to make the prose more concrete. If an edit changes a fact, correct it before delivery. When reviewing someone else's rewrite, report unsupported changes under FACT-PRESERVATION.

Keep the supported part of a mixed claim and identify any missing evidence. If no factual claim remains, recommend deletion or write "Needs evidence" and name the missing fact. Use the same check for headings and captions.

## Report format

One block per location that has hits, in document order. A location is a heading or line number for files, a slide number for decks, a paragraph ordinal for pasted text. Skip clean locations in the blocks and list them once at the end, followed by a total.

```
"Results" (line 42)
1. ANTITHESIS: "The sole writer of invoices is not the exporter. It is the importer."
   Rewrite: "Only the importer writes invoices."
2. EM-DASH: "The importer — 41 lines — is the smallest module."
   Rewrite: "The importer is the smallest module at 41 lines."

Clean: Introduction, Method, Discussion.
Total: 2 hits in 1 of 4 sections.
```

Give each hit a proposed rewrite, a deletion or a specific request for evidence. Mark requests separately from publishable text.

Write the report to a file before applying any fix. Write it to the session scratch directory, or `/tmp` if there is none; never inside the project. The delivery message links the report and quotes its Total line. "Linted" with no report file is an unverified claim.

## Scope

Lint only. Apply requested edits to the source used to generate the document.

## Credits

Written by Yunaik. Adapted from the [AGTAI version](https://github.com/agtai/skills/blob/3d064c7ca38cab24c057b9db7cecfa1b5e712933/ai-rhetoric-lint/SKILL.md). [License](LICENSE).

Wikipedia contributors documented writing patterns in [Wikipedia:Signs of AI writing](https://en.wikipedia.org/w/index.php?title=Wikipedia:Signs_of_AI_writing&oldid=1393990439) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). Their observations informed the five checks under “Relationships, evidence and boilerplate” and the extensions to WEASEL, PUFFERY and TRIAD. This skill uses original wording and examples.
