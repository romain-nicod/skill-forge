---
name: product-idea-audit
description: >-
  Market study of product ideas for {{organization}}. Checks an idea against
  the real market (the problem in numbers, who pays, who owns the field, what
  is genuinely free, commodity versus moat, the v1 boundary, what kills it){{#if passes_creative}},
  then expands it (flip the object, the user, the payer, the trigger; the 10x
  version; lateral pivots){{/if}}, and ends on one verdict: kill, reframe or
  build. Use when someone brings a product idea, a feature concept, a startup
  pitch, a business case, or a shortlist of ideas to compare. Trigger on "is
  this a good idea", "evaluate this concept", "should we build this", "poke
  holes in this", "expand on this idea", "what else could this be", "market
  check", "market study", "competitive reality check".
---

# Market study of an idea — {{organization}}

A method for taking an idea from "sounds nice" to "here is what is true, here
is what kills it{{#if passes_creative}}, and here is where else it could go{{/if}}."

## Context

- Organization: {{organization}}
{{#if user_role}}- Role of the person asking: {{user_role}}
{{/if}}{{#if domain}}- Business domain: {{domain}}
{{/if}}{{#if market}}- Target market:
{{market}}
{{/if}}{{#if platforms}}- Platforms the users already pay for:
{{platforms}}
{{/if}}{{#if competitors}}- Competitors already known (to check, never to take as given):
{{competitors}}
{{/if}}{{#if v1_budget}}- Time and means for a first version: {{v1_budget}}
{{/if}}

{{#if passes_creative}}Two passes, run in this order. The product pass establishes what is real. The
creative pass expands from that reality. Running creative first produces
enthusiasm about a market that does not exist.
{{/if}}{{^if passes_creative}}One pass, the product pass: it establishes what is real before any opinion.
{{/if}}

## The core principle: deliver the negative

Most analysis lists what is there. The value is in what is missing.

Across markets, the same blind spot repeats: everyone ships the positive,
nobody ships the negative. Handover tools produce a document of what was said,
none produce the signed list of what was never covered. Verification tools mark
true and false, none distinguish "unfound" from "contradicted". Contract
platforms track obligations that are already active, none inventory the dormant
clauses nobody ever exercised.

So on every idea, ask early: what is the negative artifact here, and does
anyone deliver it? That question alone finds the gap in most markets.

## Workflow

### Phase 0 — State the idea in one sentence

Before any research, write the idea as: for [specific person], when [trigger
moment], this [does what], so that [outcome]. If the sentence needs an "and
also", the idea is two ideas. Split them and audit separately.

### Phase 1 — Evidence sweep

Gather facts before forming opinions. Never audit from priors: named
competitors, prices and demand numbers change fast, and an audit built on
remembered market knowledge is worthless.

Minimum to collect per idea: named competitors with URLs and prices where
public, what incumbent platforms already ship natively, demand signals with
sources, and available public data if the product depends on a corpus.

{{#if research_mode_web}}**How: web search, one source after another.** Search, then open the page that
holds the claim: a search snippet is not a source. Keep each URL next to the
fact it supports. When a dimension gives nothing after a few searches, write
"not found" and move on.
{{/if}}{{#if research_mode_agents}}**How: parallel research agents.**

*Announce the cost before launching.* Parallel agents feel asynchronous. They
are not, whenever a human approval sits in the loop: every page an agent opens
can trigger a permission prompt, and five agents at once do not divide that
work, they multiply it and deliver it as a burst. So before launching, state in
one line how many approvals are expected, of what kind, and what setting
removes them. If the user sends an authorisation message mid-run ("just allow
everything"), treat it as evidence of a cost already paid and stop the source
of the interruptions. If the user is away, the same setup stalls at the first
prompt: same cause, inverted symptom.

*Fan-out.* One agent per idea when auditing several ideas; one agent per
dimension when auditing a single idea in depth (competitors, demand evidence,
technical feasibility, regulatory exposure, available public data). Agents stay
independent; the synthesis is written afterwards by you. Four to six agents is
the useful range.

*Briefing.* Adapt the bracketed parts, keep the rest, above all the first
paragraph and the output contract:

> You are running a short, FACTUAL market study for a product idea. Use web
> search and page fetching. Never invent: if you cannot find something, write
> "not found".
>
> IDEA: [one paragraph: what it does, for whom, at what moment, with the
> specific mechanism.]
>
> RETURN (compact notes, no marketing prose, no introduction, no conclusion):
> 1. Existing competitors and products addressing all or part of this problem:
>    name, URL, what it actually does, price if public. At least [N],
>    distinguishing true competitors from neighbours, and separately listing
>    what incumbent platforms already ship natively.
> 2. [The single most important question for this idea, marked as the most
>    important part of the research.]
> 3. Demand signals, quantified and sourced. URL mandatory for every figure.
> 4. What is missing from current offerings.
> 5. Three credible extrapolation angles, one sentence each on why.
> 6. The main counter-argument: why this product might not exist. Structural
>    reason, not a style reason.
>
> Format: numbered headings, short bullets, every factual claim followed by
> its URL. This is a working note, not a report.

The anti-fabrication clause is what makes the output usable; it is also what
makes agents open pages, hence the prompts. Do not remove it to reduce the cost:
announce the cost instead.

*Consuming the output.* Agent output is raw material, never pasted into the
deliverable. Read all outputs, then write in one voice; keep the URLs, drop the
prose. When two agents report different figures for the same thing, that
divergence is a finding and belongs in the deliverable.
{{/if}}{{#if research_mode_provided}}**How: only the documents the user provides.** There is no web access in this
setting. Work from the documents in the conversation and nothing else. Every
market claim that does not come from those documents (a competitor, a price, a
market size, a native feature) is written with the marker **to verify**, and
never counts as evidence in the verdict. End the study with the list of the
claims marked to verify: it is the research plan for later.
{{/if}}

### Phase 2 — Product pass

Seven lenses, in this order. Each is a question the idea must survive. Answer
only the questions that bite.

**1. The problem, in numbers.** No sourced number, no problem. If the only
evidence is "everyone knows this is painful", the idea is untested. Watch the
reverse trap: a number that proves the problem was real in 2018 may prove it has
since been solved.
- What sourced figure proves this costs someone money, time, risk or reputation?
  Who measured it, when, and were they selling something?
- Is the pain acute (a moment) or chronic (a condition)? Acute pain gets bought,
  chronic pain gets tolerated.
- Does anyone pay today to solve it in a worse way (people, spreadsheets, an
  agency)? Existing spend on an ugly workaround is the strongest demand signal.

**2. Who pays.** The most under-asked question and the most lethal. Name the
budget line, not the beneficiary. A product whose benefit lands on one person,
whose budget sits with another and whose data comes from a third has no buyer.
- Does the benefit land on the same person as the cost? If not, map the distance.
- Whose cooperation does the product require, and what do they get out of it?
- When does value appear, and is the buyer still in the room at that moment?
- What price ceiling does the closest existing product imply?

**3. Who owns the field.** Three tiers, listed separately:
- **Direct**: same job, same user. URL, what it actually does, price if public.
  No public price is itself a finding: enterprise sales and a long cycle.
- **Adjacent**: solves a neighbouring job and could extend into yours in one
  release.
- **Native**: what the platforms the users already pay for ship by default.
  Read the official documentation, not the press coverage. This tier kills more
  products than the other two combined, and it is the one people skip.{{#if platforms}}
  Start with: {{platforms}}{{/if}}

Then: what marginal price must be beaten, and is adoption of the native feature
actually happening? Shipped is not adopted; low adoption is a narrow opening, to
be stated as a bet, not a fact. A named-but-undocumented incumbent signal (a
feature name in a changelog, a roadmap hint) is written "name suggests X,
capability not confirmed" and carries no more weight in the verdict than that.

**4. What is genuinely free.** Not "nobody has this exact name", but what job
nobody does.
- What is the artifact of absence here (what is missing, unverified, unused,
  undecided), and does anyone deliver it?
- Which segment does everyone ignore, and why? Find the reason before celebrating.
- Is the gap empty because it is hard, or because it is worthless?
- What does every competitor apologise for in its own documentation?

**5. Commodity versus moat.** Name the parts of the build that are now
commodities purchasable per thousand requests; none of them is the product.
Defensibility realistically sits in one of: a closed and trusted corpus, an
artifact that can be handed to a third party as proof, hand-maintained data that
exists in no public source, a workflow position inside a system of record, or
distribution. If the answer is "our prompt" or "our UX", there is no moat. If
the data is the moat: who maintains it, at what recurring cost, and what happens
the day it goes stale?

**6. The v1 boundary.**{{#if v1_budget}} Time and means available: {{v1_budget}}.{{/if}} State what
ships: the data model in five entities or fewer, the two or three screens, and
what is explicitly out of scope, written down before the build starts. Name the
single hardest technical unknown and whether it can be tested in a day. An idea
that cannot be bounded cannot be built.

**7. What kills this.** One structural reason, not a style complaint: no budget
owner; negative incentive on a required contributor; the incumbent ships it free
and by default; an error rate incompatible with the buyer's ability to verify;
maintenance decay; regulatory exposure that caps what can be said or sold; the
moment of purchase is exactly the moment nobody has an interest in paying. State
the strongest confirmed form of the argument, then, separately, the one credible
answer to it, or admit there is none.

{{#if passes_pitch}}**8. The 90-second proof.** What single screen makes an audience understand?
If the answer is a summary of the output, the demo is weak. The strong demo is
almost always the negative artifact of the core principle.

{{/if}}{{#if passes_creative}}### Phase 3 — Creative pass

Now expand, from the reality established above. These are questions to re-run
against the idea's own established facts, not a menu to fill from the examples.

**Flip the object.** What you sell is not the obvious deliverable: not the
summary but the register, not the verdict but the attestation, not the handover
document but the map of the gaps. What by-product is worth more than the
product? If the output had to be handed to a regulator, an auditor, a buyer or a
court, what would it need to be?

**Flip the user.** Sell to the person with the power and the irritation, not the
person with the symptom. Who is irritated by this repeatedly? Can the product be
turned outward, so users apply it to other people's work rather than their own?

**Flip the payer.** Employer rather than individual, or the reverse; the tier
underneath the enterprise gate; third parties with a stake (insurers, schools,
platforms, professional bodies); success-based pricing when the product recovers
measurable money; and, when the idea routes users to third-party tools, the
value of that routing position itself.

**Flip the trigger.** From a rare event that is suffered to a frequent one that
is scheduled. Which calendar moment already exists in the user's year (renewals,
closing periods, reviews, onboarding waves) that this could attach to?

**The 10x version.** From a one-off event to continuous measurement; from a
private output to a public signal; from a disposable artifact to a queryable
memory. What would make this a system of record rather than a tool?

**Lateral pivots.** Same engine, different corpus: list three, one sentence each
on why it is credible, including one emotionally loaded domain and one where the
business model itself flips. Name the moment of use: a product tied to a
recurring moment beats a better product with no moment.

{{/if}}### Phase 4 — Verdict

Three outcomes only, and say which one out loud.

**Kill.** The idea does not survive. Name the structural reason and do not
soften it. Killing an idea early is the most valuable output of this method, and
the one people avoid delivering.

**Reframe.** The idea survives only under a different object, user, payer or
trigger. State the reframe explicitly, and warn that presenting it under the old
name will spend the pitch explaining the difference from an incumbent.

**Build.** State the v1 boundary and the one assumption that must hold.

{{#if passes_compare}}When several ideas are audited together, add the cross-idea thread: what is
the same underlying product across them. It is often the most useful finding,
and it only appears when the ideas are analysed side by side.

{{/if}}## Number hygiene

Non-negotiable: one bad number destroys the credibility of everything else.

- Every figure carries its source URL. A figure without a source is not used,
  even when it is probably right.
- "Not found" is a finding. Write it. Never fill a gap with a plausible number.
- Label vendor numbers as vendor numbers: a supplier's claim is marketing.
- Date every number and ask what has changed since.
- When two market-size estimates differ by more than a factor of two, cite
  neither as fact: report the divergence.
- Check famous statistics for origin. A number that is everywhere but whose
  primary source is nowhere is not used.
- Prefer the primary source over the article that cites it.
- The same discipline applies to every claim used to justify the verdict, above
  all in lens 7: its confirmed status is what gets weighed, not its most dramatic
  reading.

## Anti-patterns

- Falling in love with the mechanism instead of the buyer.
- Confusing "nobody does exactly this" with "there is a gap".
- Treating the code as the risk when the corpus is the risk.
- Scoring only on feasibility and impressiveness, and forgetting who pays.
- Softening the kill argument to keep the conversation pleasant.
- Presenting research output verbatim: it is raw material, the analysis is
  written afterwards, in one voice.

## Output

Write the study in {{#if output_language_fr}}French{{/if}}{{#if output_language_en}}English{{/if}}{{#if output_language_source}}the language the idea was given in{{/if}}: the one-sentence idea, the evidence with
its sources, the seven lenses{{#if passes_creative}}, the creative pass{{/if}}, then the verdict in one line
at the top and again at the end.

---

Based on Claude PM Skills by Romain Nicod (https://github.com/romain-nicod/claude-pm-skills),
licensed under CC BY 4.0. Adapted for Skill Forge to your context.
Source: skills/product-idea-audit at commit f3a395895db48e8c2c1f8e84c67321d8b68d99d5.
