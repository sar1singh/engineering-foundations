# Architecture Portfolio — What to Show and How

A portfolio for architecture interviews is evidence of decision quality, not a gallery of diagrams. Each entry should let a reviewer understand the problem, the constraints, the choices, the trade-offs, the failure modes and what you would do next.

## Portfolio principles

1. **Problem first:** business context and constraints before technology.
2. **Decisions, not diagrams:** every significant choice has an ADR or a stated trade-off.
3. **Evidence:** implementation, tests, deployment, measurements or a clear “proposal” label.
4. **Scope honesty:** say what you built, what you validated, and what remains a design proposal.
5. **Redaction:** no secrets, account IDs, personal data, employer-confidential details, or unnecessary screenshots.
6. **Narrative:** each entry has a 5–15 minute walkthrough and likely follow-ups.

## Entry template

For each project/case study, create an entry with:

- Title, level, and one-line outcome.
- Business problem and users/use cases.
- Requirements (functional) and NFRs with metrics.
- Assumptions, constraints and exclusions.
- Architecture: context/container/component/deployment diagrams; data and API design.
- Key decisions: options considered, decision, consequences, ADR links.
- Failure modes: what breaks, detection, mitigation, recovery.
- Security/observability/operability summary.
- Capacity and cost: assumptions, calculations, sensitivities.
- Evidence: repo/commit, tests, deployment evidence, diagrams, cost/cleanup notes.
- “Implemented vs proposal” section.
- Walkthrough: 5–15 minutes, including one “what changes if…” question.
- Review/revision log: feedback and what changed.

## Suggested portfolio structure

```
portfolio/
  README.md                     # index, redaction rules, how to review
  01-url-shortener/
    README.md                   # entry + walkthrough script
    requirements-nfr.md
    diagrams/
    api-contract.yaml
    data-model.md
    capacity-assumptions.md
    adrs/
    evidence/
    implemented-vs-proposal.md
  02-notification-platform/
    ...
  03-aws-production-workload/
    ...
  04-enterprise-case-study/
    ...
```

Do not commit credentials, local databases, `.env`, or raw account IDs. Store sanitized outputs and commands.

## Level-to-portfolio mapping

| Level | Portfolio contribution | Evidence focus |
|---|---|---|
| 1 | URL shortener entry (requirements, diagrams, API/data, small implementation) | Artifacts, reasoning, container evidence |
| 2 | Notification platform entry (contracts, failure table, ADRs, idempotency/retry tests) | Distributed behavior and trade-offs |
| 3 | 4 HLD case studies + capacity sheets + 6 ADRs + review/exec summary | HLD method, communication |
| 4 | AWS production workload entry (IaC, deployment, failure/recovery, cost, teardown) | Hands-on evidence and operations |
| 5 | Enterprise case study (multi-account/multi-region, migration, DR, cost, exec summary) | Defense under business constraints |

## How to present in an interview

- Start with the problem and constraints (30–60 seconds).
- Give the high-level design and the critical path (1–2 minutes).
- Deep-dive one or two decisions, including rejected alternatives.
- State failure modes, detection and recovery.
- Give numbers where you have them, and label estimates.
- Close with what you would change at 10x traffic or with a new constraint.
- Be explicit about what you owned vs what the team delivered.

## Review checklist before using an entry

- [ ] Can a reviewer understand the system from the artifacts alone?
- [ ] Are NFRs measurable and assumptions explicit?
- [ ] Is each design choice tied to a constraint and a trade-off?
- [ ] Are failure modes and recovery documented?
- [ ] Are capacity/cost numbers labeled as estimates?
- [ ] Is “implemented vs proposal” clear?
- [ ] Are secrets/PII/confidential details removed?
- [ ] Is the walkthrough 5–15 minutes and structured?
- [ ] Have you answered the likely follow-ups, including “what changes if…?”