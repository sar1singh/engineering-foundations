# Practical Projects and Architecture Portfolio

Complete these progressively. A project is not complete merely because the code runs.

The four projects build on each other: the URL shortener becomes the Level 4 capstone, the notification platform becomes the async case study, and the enterprise case study reuses the same artifacts at a larger scale.

## Project 1 — URL Shortener (Levels 1–3)

**Why this project:** small enough to finish, rich enough to cover API design, data, caching, scaling, rate limiting, analytics and failure handling.

**Requirements**
- Create a short code for a destination URL and redirect to it.
- Enforce validation (URL scheme/host), collision handling, optional expiry, and basic abuse protection.
- Redirect with correct status/caching semantics; expose metrics for redirects, errors and latency.
- Optional later: custom aliases, analytics, rate limiting per client.

**Scope**
- In: one service, one datastore, one deploy target (local/container first, AWS later).
- Out: full analytics pipeline, multi-region, custom domain management.

**Architecture diagram**
- Context and container diagrams; request flows for create and redirect; data flow for counters/analytics.

**Implementation milestones**
1. Requirements, NFRs, assumptions, capacity sketch.
2. API contract + data model + local implementation with tests.
3. Key generation/collision strategy, expiry, rate limiting (in-memory or simple store).
4. Caching decision with an ADR (cache vs DB for redirects) and metrics.
5. Containerise/deploy locally or in AWS; load-test a redirect path if time allows.
6. Portfolio pack and 10-minute walkthrough.

**Code deliverables**
- Service with create/resolve endpoints, validation, health endpoint, structured logs, tests.
- Migration/schema or key-value design; seed/data for tests.
- Load test script (optional but valuable).

**Deployment requirements**
- Local/container first; AWS deployment only after the L1/L2 evidence and with cleanup.
- HTTPS if public; least-privilege datastore access; logs/metrics.

**Testing requirements**
- Unit tests for key generation/validation/redirect.
- Integration test for create→resolve.
- Concurrency/collision test if multi-writer.
- Load test for redirect latency/throughput (record assumptions, not false precision).

**Documentation**
- Requirements/NFRs, diagrams, API contract, data model, capacity sheet, cache/DB ADR, failure modes, cost estimate (if AWS), runbook/cleanup.

**Evaluation rubric (1–5 each)**
- Requirements/NFRs are measurable and scoped.
- Design choices are justified with trade-offs, not trends.
- Data/key design fits access patterns.
- Failure handling (retries, idempotency, abuse) is explicit.
- Tests cover the risky paths.
- Artifact quality is reviewable without a live walkthrough.

**Interview discussion questions**
- How do you generate short codes without collisions at scale?
- What changes when redirects dominate 99% of traffic?
- How would you rate-limit without breaking legitimate users?
- Where would you cache, and how do you invalidate?
- How do you handle a poisoned destination URL or abuse?

---

## Project 2 — Notification Platform (Levels 2–4)

**Why this project:** event-driven design, queues, retries, DLQs, idempotency, delivery guarantees and observability are the core of distributed systems interviews and real platforms.

**Requirements**
- Accept a notification request (channel, recipient, template, priority, idempotency key).
- Process asynchronously with retries and dead-lettering.
- Model provider failures/throttling; support replay controls and observability.
- Avoid duplicate side effects; make delivery attempts auditable.

**Scope**
- In: one or two channels (e.g. email/push simulated), one queue/transport, one worker.
- Out: full provider integrations, multi-region, real phone/SMS costs.

**Architecture diagram**
- Producer → queue/topic → worker → provider/channel; DLQ/replay; observability path; data ownership.

**Implementation milestones**
1. Event contracts, domain boundaries, data ownership, failure table.
2. Worker with retries, backoff, idempotency and DLQ.
3. Poison-message test, duplicate-delivery test, replay procedure.
4. Metrics/traces/correlation IDs; SLO definition (e.g. enqueue-to-attempt latency).
5. AWS deployment (Lambda/SQS/SNS/Step Functions or ECS) with IaC; failure/recovery test.
6. Portfolio pack + defence.

**Code deliverables**
- Producer/consumer code, event schema, worker, DLQ/replay tooling, tests (including duplicate/poison), dashboard spec.

**Deployment requirements**
- Least-privilege roles, private where sensible, secrets not in code, logs with correlation IDs, alarms on DLQ depth/failure rate, clean teardown.

**Testing requirements**
- Unit: retry/backoff, idempotency, template/validation.
- Integration: enqueue→process, failure→DLQ, redrive after fix, duplicate message.
- Load/think: throughput and latency under burst (record assumptions).

**Documentation**
- Event contracts, sequence diagrams, queue configuration, failure/recovery test, idempotency strategy, SLO/dashboard spec, cost estimate, ADRs.

**Evaluation rubric (1–5 each)**
- Delivery guarantees and idempotency are correct and tested.
- Retry/DLQ design is explicit and operationally sane.
- Failure modes and recovery are documented, not assumed.
- Observability supports diagnosis (correlation, metrics, logs).
- Deployment is repeatable and clean.
- Trade-offs (at-least-once vs complexity, queue vs orchestrator) are defended.

**Interview discussion questions**
- How do you prevent duplicate processing?
- How do you handle poison messages?
- What is the difference between a timeout and a circuit breaker?
- How do you choose between SQS, SNS, EventBridge and Step Functions for this flow?
- What happens when a consumer crashes after processing but before acknowledging?

---

## Project 3 — Production-Ready AWS Application (Level 4)

**Why this project:** proves you can build, secure, observe, deploy with IaC and operate — not just draw a diagram.

**Requirements**
- A small service (reuse the URL shortener or notification platform) with HTTPS entry, private data where appropriate, managed database/storage, async work where justified, secrets, logs/metrics/alarms, IaC, CI/CD or repeatable deployment, backup/recovery and cost estimate.

**Scope**
- In: one region, one environment (sandbox), a clear cost ceiling, documented cleanup.
- Out: multi-region, full enterprise governance, production traffic.

**Architecture diagram**
- Network (VPC/subnets/SGs/NACLs/endpoints), IAM/roles, compute, storage/database, messaging, observability, CI/CD, secrets/keys.

**Implementation milestones**
1. Requirements/NFRs, capacity/cost sketch, architecture options and ADRs.
2. Network and IAM baseline; least-privilege roles.
3. Compute + database/storage selection from access patterns; deployment (IaC).
4. Secrets/encryption, logging/metrics/alarms, one controlled failure/recovery test.
5. CI/CD or repeatable deploy + rollback; cost model; teardown verification.
6. Portfolio pack + 10-minute walkthrough.

**Code deliverables**
- IaC (Terraform or CDK) with modules/stacks; application code; tests; pipeline or reproducible commands; README with teardown.

**Deployment requirements**
- Sandbox account, budget/MFA, tagging, private networking where appropriate, TLS entry, no long-lived keys, backups/restore plan, cost estimate, clean destroy.

**Testing requirements**
- Unit/integration tests; endpoint and failure-path verification; IAM allowed/denied checks; observability alarm test; deployment/rollback test; teardown verification.

**Documentation**
- Architecture diagram, IAM/network design, ADRs, cost model, runbook/incident response, teardown evidence, “implemented vs proposal” section.

**Evaluation rubric (1–5 each)**
- Least privilege and network boundaries are real, not asserted.
- IaC is repeatable and destroys cleanly.
- Observability would help diagnose a real incident.
- Failure/recovery was tested, not theorised.
- Cost is estimated and sensitivities identified.
- Documentation lets someone else operate/tear it down.

**Interview discussion questions**
- When would you choose Lambda, ECS or EC2 here?
- How do you design IAM for this workload?
- How do you observe and troubleshoot a failure in this deployment?
- How do you estimate and control cost?
- What would you change for production traffic?

---

## Project 4 — Enterprise Architecture Case Study (Level 5)

**Why this project:** tests multi-account/multi-region design, governance, migration, DR, cost and executive communication.

**Requirements**
- A realistic legacy business system with current-state constraints, target-state architecture, migration waves, security/governance, DR with RTO/RPO, operations model, cost model, ADRs/risk register, executive summary and 15-minute presentation.

**Scope**
- In: design/analysis (sandbox-only optional validation), a stated business scenario, explicit assumptions.
- Out: real production migration, actual data movement, expensive multi-region deployments.

**Architecture diagram**
- Current/target state, multi-account/network, application/service/data, migration waves, DR/recovery, governance/guardrails.

**Implementation milestones**
1. Business goals, constraints, NFRs, discovery/portfolio assessment.
2. Current/target diagrams; options and ADRs (7 Rs, strangler, cutover/rollback).
3. Landing zone/account matrix, guardrails, identity/security architecture.
4. HA/DR with RTO/RPO; migration waves and rollback.
5. Cost model at multiple traffic levels; risk register; operations model.
6. Executive summary, review deck, 15-minute defence and Q&A.

**Code deliverables**
- Design artifacts: diagrams, ADRs, risk register, cost model, migration plan, runbook. Optional: IaC scaffold for the target state (clearly labelled proposal).

**Deployment requirements**
- Design-only by default. Any sandbox validation must be small, tagged and destroyed; no production changes.

**Testing requirements**
- Design reviews (peer/self), consistency checks between NFRs and design, cost model sensitivity, rollback/cutover walkthrough, restore/DR tabletop.

**Documentation**
- Requirements/NFRs, assumptions, current/target diagrams, options/ADR, migration waves, risk register, DR/runbook, cost model, executive summary, “what remains a proposal”.

**Evaluation rubric (1–5 each)**
- Business goals and constraints drive the design.
- Options are compared with explicit trade-offs.
- DR/security/governance are coherent with the operating model.
- Migration plan is sequenced with rollback and owners.
- Cost model is transparent and sensitivity-aware.
- Executive summary is decision-focused, not technology-focused.

**Interview discussion questions**
- How do you choose RTO/RPO and a DR strategy?
- How would you migrate a legacy monolith?
- How do you balance security, delivery speed and governance?
- How do you communicate a costly architecture trade-off to executives?
- What risks remain, and who owns them?

---

## Portfolio quality bar

Every case study should include:

- Problem and business context.
- Requirements and measurable NFRs.
- Assumptions and constraints.
- Architecture diagrams (context/container/component/deployment as relevant).
- Data and API design.
- Security, reliability and observability.
- Capacity and cost estimates.
- Alternatives and ADRs.
- Failure modes and recovery.
- What you implemented vs what remains a design proposal.
- A 5–15 minute spoken walkthrough.

## Evidence and review rules

- Store evidence in a dedicated folder per project/level, with a short README linking artifacts.
- Redact secrets, account IDs, emails and customer data.
- Record the commands/outputs you relied on, not screenshots of everything.
- Ask a reviewer (or use the L3 review drill) to evaluate from artifacts alone before a live walkthrough.
- A project is complete when the rubric is met for the relevant level and the gate evidence exists — not when the repo has files.