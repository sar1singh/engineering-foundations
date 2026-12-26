# Level 3 — High-Level Design and Architecture Decision-Making

**Outcome:** convert ambiguous business requirements into a defensible architecture with quantified NFRs, capacity assumptions, diagrams, trade-offs and an evolution plan.

**Indicative effort:** 4–5 weeks.

**Completeness rule:** a module is complete when its artifacts exist and a reviewer can understand the system, constraints and rationale without a live walkthrough.

---

## The repeatable HLD method

Use this sequence for every case study:

1. Clarify users, use cases, scope and exclusions.
2. Define functional requirements.
3. Define NFRs with measurable targets (availability, latency, throughput, durability, RPO/RTO, security, cost).
4. Estimate scale: users, requests/sec, read/write ratio, data size, retention and growth.
5. Define APIs and data model.
6. Draw high-level components and request/data flows.
7. Deep-dive bottlenecks, consistency, caching, partitioning and async work.
8. Analyse failures, security, observability and recovery.
9. Compare alternatives and record ADRs.
10. Explain evolution from MVP to target scale.

---

## Module 1 — Requirements and Capacity Estimation

**Why it matters:** capacity estimates expose assumptions before they become expensive. False precision is worse than a clear assumption and a sensitivity range.

**Learning objectives**
- Separate functional from non-functional requirements.
- Distinguish peak vs average traffic and apply a burst factor.
- Estimate QPS, storage growth, bandwidth and concurrency.
- Build a latency budget and apply availability math.
- Define RTO, RPO and durability for a requirement.

**Prerequisites:** Level 1 Modules 1 and 5; Level 2 Modules 3 and 4.

**Concepts to understand**
- Functional vs non-functional requirements.
- Peak vs average traffic and burst factors.
- QPS, storage growth, bandwidth and concurrency.
- Latency budgets and availability math.
- RTO, RPO and durability.

**Recommended resources**
- Existing EngineeringOS topics: `load-testing-capacity`, `build-buy-cost-reliability-tradeoffs`
- AWS Well-Architected Framework — reliability pillar (read the resilience/DR sections)

**Practical exercise**
- Estimate traffic and storage for a URL shortener and a notification service.
- State assumptions explicitly; show rough calculations rather than false precision.

**Expected output:** assumptions sheet and capacity worksheet.

**Estimated learning time:** 4–5 hours.

**Interview questions**
- How do you estimate QPS from DAU and peak factor?
- What makes a capacity estimate wrong?
- How do RTO and RPO change the design?

**Completion criteria**
- Assumptions are numbered and each is testable/invalidatable.
- Calculations include peak, average and a burst scenario.
- Storage includes growth, retention and index overhead.
- You can explain the impact of doubling QPS on one component.

**Next topic:** Module 2 — Core Architecture Patterns.

---

## Module 2 — Core Architecture Patterns

**Why it matters:** patterns are reusable answers to recurring constraints. The skill is choosing and combining them, not naming them.

**Learning objectives**
- Apply load balancing, caching, CDN, API gateway, read replicas, partitioning, sharding, async processing, queues and event-driven patterns.
- Compare multi-tier architecture and service decomposition.
- Distinguish control plane vs data plane.

**Prerequisites:** Level 2 Modules 3 and 4; Level 3 Module 1.

**Concepts to understand**
- Load balancing, caching, CDN, API gateway.
- Read replicas, partitioning, sharding.
- Async processing, queues and event-driven patterns.
- Multi-tier architecture and service decomposition.
- Control plane vs data plane.

**Recommended resources**
- Existing EngineeringOS topics: `caching-performance`, `load-testing-capacity`, `hld-*`
- AWS Architecture Center: `https://aws.amazon.com/architecture/`

**Practical exercise**
- Design a file upload and processing system.
- Design a notification platform.
- Design a rate limiter.

**Expected output:** HLD diagrams, sequence diagrams and trade-off tables.

**Estimated learning time:** 4–5 hours.

**Interview questions**
- Which pattern would you reach for first, and what would make you reject it?
- How do you avoid a cache stampede?
- When is a queue the wrong choice?

**Completion criteria**
- Each design states the constraint that drives the pattern.
- Trade-off tables include at least one rejected alternative and why.
- You can explain where the control plane ends and the data plane begins in one design.

**Next topic:** Module 3 — Case Studies.

---

## Module 3 — Case Studies

**Why it matters:** HLD skill is demonstrated on unfamiliar systems under time pressure. The existing 13 case studies give you material; the gate requires a smaller, complete set.

**Learning objectives**
- Produce complete HLDs for four to five systems.
- Estimate capacity and define NFRs for each.
- Deep-dive the critical path and failure modes.
- Record ADRs and revise after feedback.

**Prerequisites:** Level 3 Modules 1 and 2.

**Concepts to understand**
- The HLD method applied end-to-end.
- Case-study scoping and time-boxing.
- Review and revision loops.

**Recommended resources**
- Existing EngineeringOS case studies: `hld-url-shortener`, `hld-notification-system`, `hld-file-storage`, `hld-booking-system`, `hld-payment-system`, `hld-distributed-rate-limiter`
- System Design Primer: `https://github.com/donnemartin/system-design-primer`

**Practical exercise**
Complete at least four:
1. URL shortener.
2. Notification platform.
3. File storage and processing.
4. Ride booking or food delivery (choose one).
5. Optional: metrics/logging platform or ticket booking.

For each case: 45–60 minutes for initial design, 30 minutes for a deep dive, 15 minutes to explain trade-offs aloud, then revise after feedback.

**Expected output:** 4 complete HLDs, 4 capacity/assumption sheets, 6+ ADRs, 1 architecture review presentation, 1 concise executive summary.

**Estimated learning time:** 4–5 hours per week across the module.

**Interview questions**
- Design a URL shortener / notification platform / file processing service.
- How would you estimate QPS and storage?
- What changes when traffic grows 10x?
- How would you handle a hot partition or cache stampede?

**Completion criteria**
- Each case has requirements, NFRs, capacity assumptions, components, flows, failures, security/observability and ADRs.
- You can present one case in 10 minutes and answer follow-ups.
- At least two designs were revised after feedback, with the reason recorded.

**Next topic:** Module 4 — Architecture Governance and Communication.

---

## Module 4 — Architecture Governance and Communication

**Why it matters:** architecture only creates value when decisions are recorded, reviewed and communicated. ADRs and executive summaries are professional artefacts, not paperwork.

**Learning objectives**
- Write ADRs with context, decision, consequences and status.
- Run an architecture review and give/receive critique.
- Use C4 and sequence diagrams appropriately.
- Maintain risk registers, assumptions and technical debt notes.
- Communicate decisions to technical and non-technical stakeholders.
- Describe migration and evolutionary architecture.

**Prerequisites:** Level 3 Modules 1–3.

**Concepts to understand**
- Architecture Decision Records (ADR).
- Architecture review and design critique.
- C4 diagrams and sequence diagrams.
- Risk registers, assumptions and technical debt.
- Stakeholder communication and decision summaries.
- Migration and evolutionary architecture.

**Recommended resources**
- ADRs: `https://adr.github.io/`
- Existing EngineeringOS reference: `architecture-review`

**Practical exercise**
- Present a 10-minute architecture review.
- Defend two alternatives you rejected.
- Write a one-page executive summary for a non-technical stakeholder.

**Expected output:** review pack, two rejected alternatives, one-page executive summary.

**Estimated learning time:** 4–5 hours.

**Interview questions**
- How do you write an ADR someone will actually use?
- How do you present a costly trade-off to an executive?
- How do you handle a review that contradicts your decision?

**Completion criteria**
- ADRs follow a consistent template and include consequences.
- The executive summary leads with decision, impact, risk and cost, not technology.
- The review includes at least one change made because of feedback.

**Next:** Level 3 Gate.

---

## Level 3 Gate

A reviewer should be able to understand the system, its constraints and the reasons behind the design from your artifacts alone.

**Portfolio outputs**
- 4 complete HLD case studies.
- 4 capacity/assumption sheets.
- 6+ ADRs.
- 1 architecture review presentation.
- 1 concise executive summary.

**Interview bar**
- You clarify before drawing.
- You quantify where useful.
- You identify bottlenecks and failure modes.
- You compare alternatives rather than naming technologies.
- You can evolve the design as requirements change.