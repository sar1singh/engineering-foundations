# Level 2 — Distributed Systems and Backend Architecture

**Outcome:** design services that remain correct and useful under concurrency, latency, partial failure and growth.

**Indicative effort:** 4–5 weeks. Move faster through topics you can demonstrate confidently.

**Completeness rule:** a module is complete when its practical exercise is done, the expected output exists, and you can answer the interview questions without notes.

---

## Module 1 — Service Boundaries and Domain Modelling

**Why it matters:** boundaries decide coupling, deployability and failure isolation. A boundary drawn for organisational convenience can create distributed monoliths; one drawn for the domain can create too many services.

**Learning objectives**
- Compare modular monoliths and microservices, including when not to use microservices.
- Identify bounded contexts, ownership and coupling/cohesion.
- Design API contracts and schema evolution across a boundary.
- Explain synchronous service-to-service calls and cascading failure.

**Prerequisites:** Level 1 Modules 1, 4 and 5.

**Concepts to understand**
- Modular monolith vs microservices.
- Bounded contexts, domain boundaries and ownership.
- Coupling, cohesion, API contracts and schema evolution.
- When not to use microservices.
- Synchronous service-to-service calls and cascading failure.

**Recommended resources**
- Martin Fowler — Microservices: `https://martinfowler.com/microservices/`
- Existing EngineeringOS topic: `module-boundaries`
- Google SRE Book: `https://sre.google/sre-book/table-of-contents/`

**Practical exercise**
- Split a notification platform into candidate domains.
- Identify which boundaries should remain modules rather than services.
- Write an ADR comparing modular monolith and microservices for a given scale.

**Expected output:** context map, service responsibility table and ADR.

**Estimated learning time:** 4–5 hours.

**Interview questions**
- How do you choose service boundaries?
- What indicates a boundary is wrong?
- When does a modular monolith beat microservices?

**Completion criteria**
- The context map names ownership and data per domain.
- The ADR states scale assumptions, costs and the point at which the choice would change.
- You can name at least one boundary you deliberately kept as a module and why.

**Next topic:** Module 2 — Distributed Communication.

---

## Module 2 — Distributed Communication

**Why it matters:** most production incidents are communication failures: duplicates, retries, ordering assumptions, poison messages. Delivery guarantees are a design decision, not a transport detail.

**Learning objectives**
- Compare HTTP/gRPC with message-based communication.
- Explain queues, topics, pub/sub and event streams.
- Explain at-most-once, at-least-once and effectively-once processing.
- Reason about ordering, delivery guarantees, consumer groups and backpressure.
- Apply the outbox pattern and event-driven architecture.

**Prerequisites:** Level 1 Module 4; Level 2 Module 1.

**Concepts to understand**
- HTTP/gRPC and message-based communication.
- Queues, topics, pub/sub and event streams.
- At-most-once, at-least-once and effectively-once processing.
- Ordering, delivery guarantees, consumer groups and backpressure.
- Outbox pattern and event-driven architecture.

**Recommended resources**
- Google SRE Book: `https://sre.google/sre-book/table-of-contents/`
- AWS Builders' Library: `https://aws.amazon.com/builders-library/`
- Existing EngineeringOS topics: `sqs-sns`, `consistency-availability-tradeoffs`, `replication-basics`

**Practical exercise**
- Design an order-created → payment → notification workflow.
- Explain what happens if a consumer crashes after processing but before acknowledging.
- Design a dead-letter and replay process.

**Expected output:** sequence diagram, event contract and failure-handling table.

**Estimated learning time:** 4–5 hours.

**Interview questions**
- How do you prevent duplicate processing?
- What is the difference between a queue and a pub/sub topic?
- How do you handle ordering requirements without a global order?

**Completion criteria**
- The event contract names schema, version, idempotency key and failure behaviour.
- The failure table covers crash-after-process, crash-before-ack, poison message and replay.
- You can explain why at-least-once plus idempotency is usually the practical target.

**Next topic:** Module 3 — Reliability and Resilience.

---

## Module 3 — Reliability and Resilience

**Why it matters:** resilience is engineered with bounded retries, timeouts, idempotency and load shedding. Unbounded retries convert a blip into an outage.

**Learning objectives**
- Apply timeouts, retries, exponential backoff and jitter.
- Explain circuit breakers, bulkheads, rate limits and load shedding.
- Implement idempotency keys and deduplication.
- Design health checks, graceful degradation and failover.
- Define SLIs, SLOs, SLAs and error budgets.

**Prerequisites:** Level 2 Modules 1 and 2.

**Concepts to understand**
- Timeouts, retries, exponential backoff and jitter.
- Circuit breakers, bulkheads, rate limits and load shedding.
- Idempotency keys and deduplication.
- Health checks, graceful degradation and failover.
- SLI, SLO, SLA and error budgets.

**Recommended resources**
- AWS Builders' Library: `https://aws.amazon.com/builders-library/`
- Google SRE Book: `https://sre.google/sre-book/table-of-contents/`
- Existing EngineeringOS topics: `load-testing-capacity`, `build-buy-cost-reliability-tradeoffs`
- New sub-topic: `idempotency-retries` (proposed, not yet published)

**Practical exercise**
- Add bounded retries and idempotency to an API.
- Design resilience for a third-party payment dependency.
- Define three SLIs and one SLO for a redirect service.

**Expected output:** resilience sequence diagram, test results and SLO definition.

**Estimated learning time:** 4–5 hours.

**Interview questions**
- What is the difference between a timeout and a circuit breaker?
- How do you avoid a retry storm?
- When is eventual consistency acceptable?

**Completion criteria**
- Retry policy includes max attempts, backoff, jitter and a deadline.
- Idempotency is demonstrated by a duplicate-request test.
- The SLO has a measurable SLI, a window and an error-budget consequence.
- You can name what you would shed when capacity is exhausted.

**Next topic:** Module 4 — Data at Scale.

---

## Module 4 — Data at Scale

**Why it matters:** scaling data is about access patterns, consistency and failure domains. Sharding without a key strategy creates hot spots; adding replicas without consistency rules creates stale decisions.

**Learning objectives**
- Explain replication, consistency models and quorum concepts.
- Compare strong and eventual consistency.
- Design partitioning and sharding strategies.
- Reason about hot keys, write amplification and read replicas.
- Apply cache-aside, write-through and invalidation strategies.
- Model transactions across services with sagas and compensating actions.

**Prerequisites:** Level 1 Module 5; Level 2 Modules 2 and 3.

**Concepts to understand**
- Replication, consistency models and quorum concepts.
- Strong vs eventual consistency.
- Partitioning and sharding strategies.
- Hot keys, write amplification and read replicas.
- Cache-aside, write-through and invalidation strategies.
- Transactions across services, sagas and compensating actions.

**Recommended resources**
- Existing EngineeringOS topics: `consistency-availability-tradeoffs`, `partitioning`, `replication-basics`, `redis-cache-patterns`
- AWS Builders' Library: `https://aws.amazon.com/builders-library/`

**Practical exercise**
- Compare consistency choices for an account balance vs a view counter.
- Design a sharding key for a high-volume event table.
- Model a saga for order fulfilment.

**Expected output:** consistency decision matrix, data-flow diagram and ADR.

**Estimated learning time:** 4–5 hours.

**Interview questions**
- When is eventual consistency acceptable, and who does it affect?
- How would you choose a sharding key?
- What is the difference between a saga and a distributed transaction?

**Completion criteria**
- The matrix names the consistency requirement, the mechanism and the risk for each case.
- The sharding key has a known access pattern and a hot-key analysis.
- The saga includes compensations, idempotency and a recovery path.
- You can explain one read-replica staleness scenario.

**Next topic:** Module 5 — Security and Observability by Design.

---

## Module 5 — Security and Observability by Design

**Why it matters:** security and observability are architectural properties. Threat models and telemetry shapes determine whether you detect an incident early and can reconstruct it.

**Learning objectives**
- Apply threat modelling, least privilege and defence in depth.
- Explain OAuth2/OIDC concepts, JWT validation and service identity.
- Design secrets management, encryption and key rotation.
- Design structured logs, metrics, traces and correlation IDs.
- Plan auditability, alert quality and incident response.

**Prerequisites:** Level 2 Modules 1–4.

**Concepts to understand**
- Threat modelling, least privilege and defence in depth.
- OAuth2/OIDC concepts, JWT validation and service identity.
- Secrets management, encryption at rest/in transit and key rotation.
- Structured logs, metrics, traces and correlation IDs.
- Auditability, alert quality and incident response.

**Recommended resources**
- Existing EngineeringOS topics: `security-threat-modeling`, `oauth-oidc-jwt`, `ssrf-secrets-injection`, `observability-slo-tracing`
- AWS Well-Architected Framework security and operational excellence pillars

**Practical exercise**
- Threat-model the URL shortener.
- Add correlation IDs and structured logs.
- Define dashboards and actionable alerts for latency, errors and saturation.

**Expected output:** threat model, observability plan and sample dashboard specification.

**Estimated learning time:** 4–5 hours.

**Interview questions**
- What makes an alert actionable?
- How do you correlate a trace across asynchronous services?
- What is the difference between authentication and authorisation in service-to-service calls?

**Completion criteria**
- The threat model has assets, trust boundaries, threats, controls and residual risk.
- Logs include correlation IDs and redact secrets/PII.
- Each dashboard panel maps to a decision or alert.
- You can explain one detective control and one corrective control.

**Next:** Level 2 Gate.

---

## Level 2 Gate

Produce and defend a resilient notification platform design:
- API and event contracts.
- Service boundaries and data ownership.
- Queue/retry/idempotency strategy.
- Failure modes and recovery.
- Security and observability controls.
- At least three ADRs documenting meaningful trade-offs.

Answer interview questions:
1. How do you prevent duplicate processing?
2. How do you handle poison messages?
3. What is the difference between a timeout and a circuit breaker?
4. When is eventual consistency acceptable?
5. How do you avoid cascading failures?
6. When would you choose a modular monolith over microservices?

**Gate evidence:** sequence diagram, event contract, failure table, 3 ADRs, dashboard/alert spec, and a 10-minute defence.