# Learning Path — Five Levels, One Next Step

**Purpose:** remove “what should I study today?” by making the next action derivable from a small amount of state: target role, current level, completed evidence, and available time.

**Audience:** an experienced Node.js/AWS backend engineer moving toward Solution Architect / Cloud Solution Architect. Roughly 9 hours/week (1 h weekdays, 4 h weekend). Indicative 24–32 weeks.

## 1. Entry rule (do not skip, do not assume)

1. Do the 20-minute diagnostic in `START-HERE.md` §5.
2. Score yourself honestly on six statements: request trace, NFR writing, containerisation, API contracts + tests, data model/index justification, cloud shared-responsibility.
3. **Default entry:** Level 1, Module 1. It is the first topic that teaches something the 10 years of experience may not have made explicit (requirements vs design decisions, NFR phrasing, views).
4. **Fast path:** if you answer all six diagnostic items without notes and produce the Day-1 artifact in under 60 minutes, start at Level 1 Module 2 and keep L1-M1 as a 30-minute refresher. Do not start at Level 3 or 4 because the material feels familiar.
5. **Slow path:** if any item is a 0–1, start at Level 1 Module 1 and do not skip it.

The diagnostic decides *where*, not *whether*. The first week still begins with a real technical topic.

## 2. The five levels

| Level | Name | Modules | Exit gate | Indicative time |
|---|---|---|---|---|
| 1 | Architecture and Engineering Foundations | 6 | Six verbal/practical items (see `LEVEL-1-FOUNDATIONS.md`) | 20–24 h |
| 2 | Distributed Systems and Backend Architecture | 5 | Defend a resilient notification platform design | 18–22 h |
| 3 | High-Level Design and Architecture Decision-Making | 4 | 4 HLD case studies, 4 capacity sheets, 6 ADRs, 1 review, 1 executive summary | 18–22 h |
| 4 | AWS Solution Architecture and Hands-on Implementation | 7 + capstone | Deployment + IaC + failure/recovery + cost/teardown + 10-min walkthrough | 45–60 h |
| 5 | Advanced and Enterprise Architecture | 6 + final capstone | Enterprise package + 15-minute defence | 24–32 h |

Levels are cumulative. A level gate is not passed because time was spent; it is passed when the evidence exists.

## 3. Prerequisite graph (abridged)

```
L1-M1 Architecture Foundations
 ├─ L1-M2 Networking
 │   └─ L1-M6 Cloud Fundamentals ─┬─ L4-M1 IAM/Global Infra
 ├─ L1-M3 Runtime/Deployment ──────┴─ L4-M7 IaC/Delivery
 ├─ L1-M4 Backend Refresher ──┬─ L2-M1 Service Boundaries ── L2-M2 Communication ── L2-M3 Reliability ── L2-M4 Data at Scale ── L2-M5 Security/Obs
 │   └─ L1-M5 Data Foundations ┘                                             └─ L3-M2 Patterns ── L3-M3 Case Studies ── L3-M4 Governance
 └─ L1-M4/L1-M5 ── L3-M1 Requirements/Capacity ── L3-M3
L2-* ── L4-M2 VPC ── L4-M3 Compute/Storage ── L4-M4 Databases/Caching ── L4-M5 Messaging ── L4-M6 Security/Ops ── L4-M7 IaC ── L4 Capstone ── L4 Gate
L4-* ── L5-M1 HA/DR ── L5-M2 Governance ── L5-M3 Security Architecture ── L5-M4 Migration ── L5-M5 Cost/Performance ── L5-M6 Leadership ── Final Capstone
```

If a prerequisite is not evidenced, the next item is blocked even if the current item feels easy. The app implements this check in `getNextAction`.

## 4. Completion rule (five dimensions)

A topic is complete only when all applicable dimensions are evidenced:

| Dimension | Evidence |
|---|---|
| Knowledge | Explain without notes, including one trade-off |
| Practice | Solve the scenario/exercise |
| Implementation | Complete the lab or code task where relevant |
| Interview | Answer a representative question with trade-offs |
| Evidence | Save diagram, code, config, test output, cost estimate, or decision record |

Reading or watching is not completion. A video is a resource, not evidence.

## 5. Weekly cadence (9 h baseline)

- **Weekdays (1 h/day):** one focused block — read the minimum to explain the concept, then do the day’s practical task.
- **Weekend (4 h):** one longer lab or design exercise, then a 30-minute review.
- **Every week:** at least one tangible artifact (diagram, ADR, test output, cost sheet, deployment evidence).
- **Every fourth week:** revisit weak areas and re-answer previously failed questions after 48 hours.
- **If you have 6–7 h:** keep the sequence, extend the calendar. Never skip a prerequisite to hit a date.

## 6. How the next action is chosen

The engine (`getNextAction` in the app data layer) applies these rules in order:

1. If the current level gate has no evidence and the level’s last topic is complete → recommend the gate review.
2. Otherwise, choose the first topic in the lowest level whose prerequisites are all evidenced and whose own evidence is incomplete.
3. Within that topic, order work as: learn → practice → implement (if a lab exists) → interview question → save evidence.
4. If the learner has less time than the topic’s estimate, recommend the first sub-step only (e.g. “read + draw the context diagram”), not the whole topic.
5. If evidence exists for a topic, do not recommend it again. Incomplete dimensions are shown as remaining work.

Progress is stored per topic per dimension (0–3). A topic with knowledge=2 but implementation=0 is “in progress”, not complete.

## 7. Gates

| Gate | Pass condition |
|---|---|
| L1 | Explain the URL shortener in 5–7 min; trace DNS→DB; explain public/private networking; explain data model/index choices; name NFRs + 3 failure modes; show a working small API/container |
| L2 | Produce and defend a notification platform design: contracts, boundaries, data ownership, queue/retry/idempotency, failures, security/observability, 3 ADRs; answer 6 interview questions |
| L3 | 4 HLDs, 4 capacity sheets, 6+ ADRs, 1 review presentation, 1 executive summary; reviewer understands from artifacts alone |
| L4 | Working deployment + repeatable IaC; network/IAM diagrams; one controlled failure/recovery; observability evidence; cost + teardown evidence; 10-min walkthrough |
| L5 | Enterprise package: goals/NFRs, current/target, multi-account/network, service/data, security/governance, DR with RTO/RPO, migration/rollback, observability, cost model, ADRs/risk register, exec summary + 15-min presentation |

## 8. When something goes wrong

- **Behind schedule:** reduce scope, not sequence. Drop `OPTIONAL` items, lengthen the calendar, keep gates.
- **Topic feels too easy:** do the gate items and the interview follow-ups; if they pass, mark it complete and move on. Familiarity is not evidence.
- **Topic feels too hard:** do the prereqs listed in the level file, then do a 25-minute stuck review (write what you know, what is missing, one question). Do not switch to a different topic for more than one session.
- **Lab fails:** fix the smallest possible change, capture the error, and record the fix in the lab evidence. A failed lab with a recorded root cause is still evidence.
- **No time this week:** do the 25-minute minimum (one artifact fragment). Keep the streak of evidence, not the streak of minutes.

## 9. How this connects to the application

- `src/data/syllabus/solution-architect-track.ts` holds levels, modules, topic slugs, prerequisites, lab references, projects, and the seven-day plan.
- `/architect-track` renders the level roadmap, the computed next action, labs, projects, and the starter plan.
- Progress is stored per topic/dimension in the browser (`localStorage`) for this track until the server-side progress repository is extended; the app shows exactly what is incomplete.
- Existing syllabus pages (`/syllabus/[slug]`) remain the learning surface for mapped topics; the track does not duplicate their content.