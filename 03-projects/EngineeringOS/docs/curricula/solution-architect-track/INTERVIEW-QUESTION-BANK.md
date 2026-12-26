# Solution Architect Interview Question Bank

Use the answer structure below for architecture questions. For experience questions, use a concise STAR structure and quantify impact where possible. Distinguish what you personally owned from what the team delivered.

## Answer structure (architecture)

1. Clarify requirements and scope.
2. State assumptions.
3. Quantify scale and NFRs.
4. Present a simple high-level design.
5. Deep-dive the critical path.
6. Explain data, consistency and failure handling.
7. Cover security, observability and operations.
8. Compare alternatives and state trade-offs.
9. Summarise risks and evolution.

## Scoring (per answer)

| Score | Meaning |
|---|---|
| 0 | Missing/incorrect; no structure |
| 1 | Partially correct; some trade-offs |
| 2 | Correct, structured, quantifies where useful, names trade-offs and one failure mode |

Score 2 only if you can handle one follow-up (“what changes if…?”).

## Level 1

- Walk me through what happens when a browser calls an HTTPS API.
  - *Tests:* DNS → TCP/TLS → HTTP, LB, app, data; where state and caching live.
  - *Strong answer includes:* resolution, handshake, request/response, status codes, TLS vs HTTP, failure points.
- Explain public and private subnets.
  - *Tests:* routing, egress, ingress, SG/NACL, NAT/endpoints.
- How do indexes improve reads and what do they cost?
  - *Tests:* access patterns, write amplification, storage, selectivity.
- What is the difference between authentication and authorisation?
  - *Tests:* identity vs permissions; service-to-service implications.
- What makes a service stateless?
  - *Tests:* state externalised, scaling, retries, sessions.
- How would you design a URL shortener at a high level?
  - *Tests:* requirements, data model, key generation, caching, failure handling.

## Level 2

- How do you make a message consumer idempotent?
  - *Tests:* idempotency keys, dedupe store, at-least-once, side effects.
- How do you handle retries without causing a retry storm?
  - *Tests:* backoff, jitter, max attempts, deadlines, load shedding, DLQ.
- When is eventual consistency acceptable?
  - *Tests:* business impact, user experience, reconciliation, staleness bounds.
- How do you prevent cascading failures?
  - *Tests:* timeouts, breakers, bulkheads, load shedding, backpressure.
- How do you choose service boundaries?
  - *Tests:* domain coupling, ownership, deploy/unit economics, when not to split.
- What is the difference between a queue and a pub/sub topic?
  - *Tests:* decoupling, delivery semantics, fan-out, retention, consumption.
- How would you design a notification platform end to end?
  - *Tests:* contracts, retries, DLQ, idempotency, observability, provider failure.

## Level 3

- Design a URL shortener / notification platform / file processing service.
  - *Tests:* clarification, NFRs, capacity, components, bottlenecks, failures.
- How would you estimate QPS and storage?
  - *Tests:* assumptions, peak factor, read/write ratio, growth, retention.
- What changes when traffic grows 10x?
  - *Tests:* bottlenecks first, then data/cache/architecture; cost/ops.
- How would you handle a hot partition or cache stampede?
  - *Tests:* key design, sharding, request coalescing, TTL/jitter, fallback.
- How do you explain and document an architecture decision?
  - *Tests:* ADR quality, alternatives, consequences, stakeholder value.
- How do you run an architecture review?
  - *Tests:* scope, criteria, critique, decisions, follow-ups.

## Level 4

- Design a secure AWS VPC for a public API and private database.
  - *Tests:* subnets, routes, SGs/NACLs, endpoints, TLS, least privilege.
- When would you choose Lambda, ECS or EC2?
  - *Tests:* workload shape, duration, concurrency, ops model, cost, state.
- How do SQS visibility timeout and DLQ work?
  - *Tests:* retries, max receives, redrive, idempotency, poison messages.
- How would you design IAM roles for a workload?
  - *Tests:* trust vs identity policies, least privilege, temporary credentials, no keys.
- How would you observe and troubleshoot a production AWS service?
  - *Tests:* logs/metrics/traces, alarms, correlation IDs, diagnostic plan.
- How would you estimate and control AWS cost?
  - *Tests:* drivers, tagging/budgets, rightsizing, data transfer, commitments, unit economics.
- How do you design for high availability vs disaster recovery?
  - *Tests:* RTO/RPO, multi-AZ vs multi-region, failover, data loss, cost.

## Level 5

- Design a multi-account AWS landing zone.
  - *Tests:* Organizations/OUs, SCPs, guardrails, logging, identity federation, account vending.
- How do you choose RTO/RPO and a DR strategy?
  - *Tests:* business impact, replication, failover, restore testing, cost/complexity.
- How would you migrate a legacy monolith?
  - *Tests:* 7 Rs, strangler, waves, data migration, cutover/rollback, ops transition.
- How do you balance security, delivery speed and governance?
  - *Tests:* guardrails vs autonomy, exceptions, risk acceptance, compliance evidence.
- How do you communicate a costly architecture trade-off to executives?
  - *Tests:* decision framing, options, cost/risk, recommendation, next step.
- How do you keep a roadmap honest when priorities change?
  - *Tests:* dependencies, capacity, debt, deprecation, decision log.

## Weekly interview drill

Once per week:

1. Pick 3 questions from the current level.
2. Answer aloud without notes; record yourself if useful.
3. Score 0–2 on correctness, structure, trade-offs and clarity.
4. Rewrite only the weak answer.
5. Re-answer after 48 hours.
6. Log the score and the specific gap in `PROGRESS-TRACKER.md`.

## Follow-up probes to practice

- “What changes if traffic 10x?”
- “What changes if the datastore fails?”
- “What changes if the requirement drops from 99.99% to 99.9%?”
- “What would you do first, and what would you not build?”
- “How would you know this design failed in production?”
- “What is the cost of this choice, and who owns it?”