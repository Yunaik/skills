---
name: ai-rhetoric-lint
description: "Lint text for banned AI-writing rhetorical structures (antithesis, trailing reveal, triad with payoff, mirrored clauses, participle tack-ons, abstract causality, meta-catalogues), em dashes, and register violations (copula avoidance, weasel attribution, puffery, vague architecture wording, AI vocabulary), reporting each hit with a rewrite. Use whenever the user asks to lint, check, review, or de-AI-ify prose for rhetoric, tone, or register, and before delivering any polished AI-drafted text: docs, reports, READMEs, PR descriptions, emails, slide decks, headings, or pasted paragraphs."
license: MIT
---

# Rhetoric Lint

Check text against a fixed list of banned rhetorical structures and register rules, then report every hit with a rewrite. The bans are structural: a paraphrase of a banned shape is a hit even when it shares no words with the examples below.

The target register is the flat tone of a good paper, where the evidence supplies the interest. AI-drafted text drifts toward these devices, a repeated device reads as engagement bait, and drafting-time restraint decays over a long document, so a dedicated lint pass catches what slipped.

## Inputs

Accept any text: a file (markdown, HTML, docx, a deck), a diff, or pasted prose. When the text has headings or titles, extract them and lint them first as a sequence, since heading-level devices are most visible read in a list. Then lint body paragraphs, captions, and callouts in order.

## Banned structures

1. ANTITHESIS: a negated clause paired with an affirmed one. Shapes include "not X but Y", "X, not Y", "is not A; it is B".
   - Hit: "The asset we bring is not model quality; it is deployments that emit outcome labels"
   - Rewrite: "Our deployments emit outcome labels nobody outside can see"
2. TRAILING-REVEAL: the sentence's payoff held to the final clause, attached with ", and", ", which", or a dash.
   - Hit: "The printer can collate 40 pages, and the manual never mentions it"
   - Rewrite: "The manual omits the printer’s 40-page collation feature"
3. TRIAD: a three-part list whose third item lands a twist.
   - Hit: "Four improvable surfaces, four concrete moves, and the cheapest one is a 41-line file with a finished paper attached"
   - Rewrite: "The 41-line memory optimiser is the cheapest surface to fill"
4. MIRRORED: a phrase folded back on itself for effect.
   - Hit: "Three stages are shipped, two are open, and the two that are open are the research"
   - Rewrite: "Three of five stages are shipped; verification and task supply are open"
5. PARTICIPLE: a trailing "-ing" clause bolted onto a finished sentence to assert significance ("highlighting", "reflecting", "underscoring", "ensuring", "showcasing", "fostering"). The clause claims a meaning the sentence never established.
   - Hit: "The palette uses blue, green, and gold, reflecting the community's deep connection to the land"
   - Rewrite: "The architect chose blue, green, and gold to reference bluebonnets and the Gulf coast"
6. ABSTRACT-CAUSALITY: an abstract category or tidy count uses a broad causal verb to claim a praised outcome. The mechanism and observable result remain unnamed. Common subjects include decisions, pillars, capabilities, principles, and factors; common outcomes include coherent, seamless, compelling, robust, and effective.
   - Hit: "Four product decisions make the Atlas experience coherent"
   - Rewrite: "Atlas uses the same interaction model across its core workflows"
   - Hit: "Four pillars drive quality: tests, backups, logs and support"
   - Rewrite: "List the tests and backups. Request restore evidence before claiming they improve recovery."
   A count, a colon, and a list of category labels is this shape with a dull verb. The colon introduces a list, and the title states no finding. The section marker or eyebrow holds the count. The title states what the listed items jointly prove.
7. META-CATALOGUE: an abstract source such as "the literature", "research", "the field", or "the framework" takes a broad organising verb and a list of generic categories. The sentence announces coverage and supplies no substantive finding.
   - Hit: "Survey literature defines the object, its boundaries, its taxonomies, and the questions that remain open"
   - Rewrite: "Surveys disagree on whether external stores count as agent memory"

## Register rules

- SO-CLAUSE: a conclusion tacked onto a statement with a comma and "so": "the judge drifts under optimisation, so the comparison costs more". The connective asserts the reasoning the sentence never shows, and it is the trailing-reveal shape with a different joint. Write two sentences, or state the conclusion first and give the reason after it: "The comparison costs more once the judge drifts." A sentence opening with "So" is the same move and counts here. "So that" introducing a purpose ("indexed so that one query returns the answer") is not a hit.
- EM-DASH: em dashes are banned everywhere. Use commas, colons, semicolons, or parentheses.
- COPULA: an elaborate verb standing in for "is" or "has": "serves as", "stands as", "boasts", "features", "offers", "represents". "Gallery 825 serves as the exhibition space" becomes "Gallery 825 is the exhibition space".
- WEASEL: an opinion attributed to an unnamed authority: "experts argue", "observers have noted", "industry reports suggest". The rewrite names the source; when no source exists, mark the sentence as needing one.
- PUFFERY: significance inflation and promotional tone: "a pivotal moment", "a testament to", "vibrant", "nestled in the heart of", "rich cultural heritage", "reflects broader trends". The rewrite states the checkable fact and drops the applause: "Nestled in the breathtaking Gonder region, the town boasts a rich heritage" becomes "The town is in the Gonder region, known for its weekly market".
- CARRY: "carry", "carries", "carrying" for holding meaning, weight, or content: "the evidence carries the interest", "both clauses carry facts", "the number that carries the argument". Banned outright, including inside these rules. Use the plain verb: shows, proves, states, holds, includes, has. Literal transport ("the pipe carries water") is fine.
- OWN: "own", "owns", "owned", and "owning" are banned as verbs for architectural responsibility. State the exclusive permission, stored object, enforced boundary, or lifecycle operation. "The memory plane owns durable state" becomes "Only the memory service can write durable agent records".
- BROAD-VERB: flag verbs such as "manages", "handles", "supports", "enables", "powers", "drives", "governs", "orchestrates", "processes", "maintains", and "ensures" when the sentence omits the observable operation. "The runtime manages memory" becomes "The runtime writes a checkpoint after each completed tool call". "Compiles" requires a defined transformation with named inputs and outputs.
- GENERIC-NOUN: flag nouns such as "state", "context", "action", "memory", "data", "policy", "workflow", "capability", "platform", "layer", and "plane" when their contents or boundaries remain unnamed. "The platform processes context for every action" becomes "Before each model call, the memory service selects records matching the active user and task". A precise definition earlier in the same section can supply the scope.
- UNGROUNDED-ADJECTIVE: flag adjectives such as "durable", "relevant", "secure", "scalable", "robust", "efficient", "dynamic", "unified", "real-time", "personalized", and "comprehensive" when the text supplies no verification condition. "The service provides durable state" becomes "User preferences remain in PostgreSQL after a process restart".
- A colon may scope a heading ("Proposal 1: a learned memory write policy"). A colon that stages a reveal counts as TRAILING-REVEAL.
- A heading or title is one sentence with no semicolon. It holds at most two clauses, joined by a comma or a conjunction, and both clauses state facts. A semicolon in a title is a SPLIT-POINT hit: rewrite the two halves into one claim. A setup clause paired with a payoff clause is a hit under whichever structure it matches.
- REGISTER: the catch-all tag. Monotone test: read the sentence flat, with no pauses. A sentence that only works performed is a hit even when none of the listed structures matches exactly.

## Soft signals

- VOCAB: the one keyword check, reported at low confidence and kept apart from the structural bans. Words that spike in post-2023 AI text: delve, underscore, showcase, testament, pivotal, crucial, vibrant, intricate, fostering, garner, interplay, enduring, canon and canonical as status claims, tapestry and landscape as abstract nouns, align with. "Canonical" naming a defined technical form (canonical URL, canonical form) is not a hit. One hit in isolation is noise; several in a paragraph mark that paragraph for a structural re-read. Report VOCAB grouped per paragraph, never one entry per word.

## Detection method

Match structure, never keywords; VOCAB is the sole keyword rule and stays a soft signal. For each sentence, locate where the information peak lands: a sentence whose weight sits in the final clause after a setup is TRAILING-REVEAL regardless of connective, and a sentence built on a negation-affirmation pair is ANTITHESIS with or without the word "not". ABSTRACT-CAUSALITY requires an abstract subject connected by a broad causal verb to an outcome stated only as a positive quality. META-CATALOGUE requires an abstract source, a broad organising verb, and an enumeration of generic containers. In architecture prose, the verb names an observable operation, the noun has defined contents or boundaries, and the adjective has a verification condition. OWN is a keyword-level architecture ban. BROAD-VERB, GENERIC-NOUN, and UNGROUNDED-ADJECTIVE require missing operational detail; the example words alone never produce a hit. A count remains clean when the sentence gives an observable result, such as "Three of five services exceed 200 ms." When one sentence matches several structures, tag the dominant one and mention the rest in the same entry.

## Report format

One block per location that has hits, in document order. A location is a heading or line number for files, a slide number for decks, a paragraph ordinal for pasted text. Skip clean locations in the blocks and list them once at the end, followed by a total.

```
"Results" (line 42)
1. ANTITHESIS: "the gain is not from scale; it is from outcome labels"
   Rewrite: "the gain comes from outcome labels"
2. EM-DASH: "the optimiser — 41 lines — is the smallest surface"
   Rewrite: "the optimiser, at 41 lines, is the smallest surface"

Clean: Introduction, Method, Discussion. Total: 2 hits in 1 of 4 sections.
```

Every hit gets a rewrite. A rewrite keeps the sentence's fact and drops the device; when the device was the only content, say so and mark the sentence as needing a real claim.

Write the report to a file before applying any fix. Write it to the session scratch directory, or `/tmp` if there is none; never inside the project. The delivery message links the report and quotes its Total line. "Linted" with no report file is an unverified claim.

## Scope

Lint only. Apply fixes when the user asks, and then edit the source the text is generated from rather than a built output file.


Written by Yunaik. Adapted from the [AGTAI version](https://github.com/agtai/skills/blob/3d064c7ca38cab24c057b9db7cecfa1b5e712933/ai-rhetoric-lint/SKILL.md). [License](LICENSE).
