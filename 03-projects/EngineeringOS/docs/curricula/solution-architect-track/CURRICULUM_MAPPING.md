# Curriculum Mapping — Solution Architect Track vs EngineeringOS

**Source:** the 13-file `EngineeringOS-Solution-Architect-Track.zip` (see `SOURCE-MANIFEST.md`).
**Rule:** the Master Syllabus owns topic identity. This document decides what is reused, what needs depth, and what is genuinely new. It does not create duplicate topic IDs.

## Classification key

| Class | Meaning | Action |
|---|---|---|
| `EXISTING` | Already adequately covered | Reference the slug; no new content |
| `EXPAND` | Exists, but the track needs more depth or a different lens | Add exercises/artifacts; extend the existing topic if needed |
| `ADD` | Genuinely missing for a Solution Architect | Propose a new topic ID; publish in a follow-up phase |
| `OPTIONAL` | Useful, not essential for the target role | Do not block progress |
| `ADVANCED` | Schedule after the core track | L5 only |

## Level 1 — Architecture and Engineering Foundations

| # | Curriculum topic | Learning objective | Existing slug(s) | Class | Practical exercise | AWS lab | Assessment | Time | Prereqs |
|---|---|---|---|---|---|---|---|---|---|
| L1-M1 | Architecture foundations (requirements, NFRs, views, request lifecycle) | Explain and diagram a small production service; separate requirements from design decisions | — | `ADD` → `architecture-foundations` | URL shortener requirements + context/container diagrams + 5 failure points | None (reasoning only) | 5–7 minute verbal walkthrough; L1 gate Q1–Q6 | 3 h | None |
| L1-M2 | Networking for architects | Trace DNS → TCP/TLS → HTTP; reason about CIDR, subnets, SG/NACL, LB/CDN | `cs-os-networking-foundations` | `EXPAND` | One-page flow diagram + CIDR worksheet + written DNS/TCP/TLS explanation | None | Explain public/private reachability without notes | 4–5 h | L1-M1 |
| L1-M3 | Linux, runtime and deployment basics | Explain processes, containers, config-vs-image, logs, and rollback | `process-lifecycle`, `streams` (runtime concepts only) | `ADD` → `runtime-deployment-basics` | Containerise a Node API; health endpoint; stop/restart and explain lost state | None | Dockerfile + run instructions + short note on image vs runtime config | 3–4 h | L1-M1, basic CLI |
| L1-M4 | Backend architecture refresher | Design versioned APIs, validation, errors, idempotency and tests | `validation`, `error-handling`, `logging`, `config-management`, `api-design-contracts` | `EXPAND` | OpenAPI spec + implemented short-link API + tests + one ADR | None | API contract review; tests pass; ADR defends one choice | 4–5 h | L1-M1, JS basics |
| L1-M5 | Data and storage foundations | Choose relational vs key-value by access pattern; justify indexes and consistency | `indexes`, `query-tuning`, `replication-basics`, `partitioning`, `select`, `joins` | `EXPAND` | ER diagram + schema + 3 indexed queries + relational-vs-key-value comparison | None | Explain index choices and read/write trade-offs | 4–5 h | L1-M1, basic SQL |
| L1-M6 | Cloud fundamentals | Map components to cloud categories; apply shared responsibility; identify cost drivers | `iam`, `vpc`, `ec2`, `s3`, `rds`, `lambda`, `sqs-sns`, `dynamodb` | `EXPAND` | Cloud deployment sketch + shared-responsibility table + cost-driver list | None (no provisioning) | Explain what the provider vs team owns; name 3 cost drivers | 3–4 h | L1-M2, L1-M5 |
| L1 Gate | Demonstrate L1 competence | Explain the URL shortener end-to-end and identify failure modes | — | — | 5–7 min walkthrough + working small API/container evidence | — | All six gate items, no notes | — | L1-M1…M6 |

## Level 2 — Distributed Systems and Backend Architecture

| # | Curriculum topic | Learning objective | Existing slug(s) | Class | Practical exercise | AWS lab | Assessment | Time | Prereqs |
|---|---|---|---|---|---|---|---|---|---|
| L2-M1 | Service boundaries and domain modelling | Choose modular monolith vs microservices with evidence; own boundaries | `module-boundaries` | `EXPAND` | Domain split for a notification platform + responsibility table + ADR | None | ADR compares monolith vs microservices at a stated scale | 4–5 h | L1-M4, L1-M5 |
| L2-M2 | Distributed communication | Explain delivery guarantees, ordering, outbox, DLQ and replay | `sqs-sns`, `consistency-availability-tradeoffs`, `replication-basics` | `EXPAND` | Order → payment → notification sequence + event contract + failure table | `sqs-sns` lab (proposed; none exists yet) | Explain duplicate processing and poison messages | 4–5 h | L1-M4 |
| L2-M3 | Reliability and resilience | Add bounded retries, idempotency, breakers, shedding and SLIs/SLOs | `load-testing-capacity`, `build-buy-cost-reliability-tradeoffs` | `EXPAND` (idempotency/retry topic is missing) → add `idempotency-retries` | Resilience sequence + retry/idempotency tests + 3 SLIs/1 SLO | `api-gateway` or `step-functions` lab (existing) | Answer: timeout vs circuit breaker; retry storm | 4–5 h | L2-M2 |
| L2-M4 | Data at scale | Compare consistency models, sharding keys, caches and sagas | `consistency-availability-tradeoffs`, `partitioning`, `replication-basics`, `redis-cache-patterns` | `EXPAND` | Consistency matrix + sharding-key design + order-fulfilment saga + ADR | `dynamodb` lab (proposed) | Justify eventual consistency for a counter vs a balance | 4–5 h | L2-M2, L1-M5 |
| L2-M5 | Security and observability by design | Threat-model a system; design correlation IDs, logs, metrics, traces and alerts | `security-threat-modeling`, `oauth-oidc-jwt`, `ssrf-secrets-injection`, `observability-slo-tracing` | `EXPAND` | Threat model + observability plan + dashboard/alarm spec | `vpc` lab (existing, network/security boundary) | Review a threat model and an alert that is actionable | 4–5 h | L2-M1, L1-M6 |
| L2 Gate | Defend a resilient notification platform design | Produce contracts, boundaries, queue/retry/idempotency strategy, failures, security/observability and 3 ADRs | `hld-notification-system` | `EXISTING` (case study) | 10-minute defence + artifact pack | Use existing labs only | Interview Q1–Q6 from the ZIP | — | L2-M1…M5 |

## Level 3 — High-Level Design and Architecture Decision-Making

| # | Curriculum topic | Learning objective | Existing slug(s) | Class | Practical exercise | AWS lab | Assessment | Time | Prereqs |
|---|---|---|---|---|---|---|---|---|---|
| L3-M1 | Requirements and capacity estimation | State assumptions and estimate QPS, storage, bandwidth, latency and RTO/RPO honestly | `load-testing-capacity`, `build-buy-cost-reliability-tradeoffs` | `ADD` → `requirements-capacity-estimation` | Capacity worksheet for URL shortener + notification service with explicit assumptions | None | Assumptions sheet reviewed for false precision | 4–5 h | L1-M1, L1-M5 |
| L3-M2 | Core architecture patterns | Select and combine LB/cache/CDN/gateway/replica/queue patterns for a requirement set | `hld-*`, `caching-performance`, `load-testing-capacity` | `EXPAND` | Three designs (file upload, notification, rate limiter) + trade-off tables | None | Compare alternatives, not named technologies | 4–5 h | L2-M3, L2-M4 |
| L3-M3 | Case studies | Produce complete HLDs for 4–5 systems with NFRs, flows, failures and ADRs | `hld-url-shortener`, `hld-notification-system`, `hld-file-storage`, `hld-booking-system`, `hld-payment-system`, `hld-distributed-rate-limiter` | `EXISTING` | 4 case studies + 4 capacity sheets + 6 ADRs + 1 review + 1 executive summary | None | Reviewer understands constraints and rationale from artifacts alone | 4–5 h/wk | L3-M1, L3-M2 |
| L3-M4 | Architecture governance and communication | Write ADRs, run a review, brief stakeholders, and describe evolution/migration | `architecture-review` (content reference) | `ADD` → `architecture-decision-records` | 10-minute review + two rejected alternatives + one-page executive summary | None | Review feedback incorporated; summary is decision-focused | 4–5 h | L3-M3 |
| L3 Gate | Defensible HLD package | Artifacts alone let a reviewer understand the system, constraints and rationale | — | — | Package + 15-minute walkthrough | — | Interview bar (clarify, quantify, bottleneck, alternatives, evolve) | — | L3-M1…M4 |

## Level 4 — AWS Solution Architecture and Hands-on Implementation

| # | Curriculum topic | Learning objective | Existing slug(s) | Class | Practical exercise | AWS lab | Assessment | Time | Prereqs |
|---|---|---|---|---|---|---|---|---|---|
| L4-M1 | Global infrastructure and IAM | Design least-privilege roles/policies; prove allowed/denied; read CloudTrail | `iam`, `kms`, `cloudtrail` | `EXPAND` | IAM role + allowed/denied tests + sanitised policy + CloudTrail review | `iam` lab (proposed; none exists) | Explain trust vs identity policy and why keys are avoided | 6–8 h | L1-M6, L2-M5 |
| L4-M2 | VPC and networking | Build two-AZ public/private network; validate routes, SGs/NACLs, endpoints and flow logs | `vpc` | `EXPAND` | Two-AZ VPC + route/connectivity matrix + flow logs | `lab-aws-vpc-two-az-foundation` (existing) | Explain private egress and denied inbound | 6–8 h | L1-M2, L4-M1 |
| L4-M3 | Compute and object storage | Compare EC2/ECS/Lambda; deploy behind an ALB; secure S3; integrate API Gateway | `ec2`, `s3`, `lambda`, `api-gateway`, `ecs-eks` | `EXPAND` | Deploy small API (EC2/ALB or ECS), S3 least-privilege object test, Lambda + API Gateway | `lab-aws-ecs-service-blue-green`, `api-gateway` lab (existing) | Explain operational responsibility differences | 8–10 h | L4-M2 |
| L4-M4 | Databases and caching | Design from access patterns; Multi-AZ/replicas/TTL; cache hit/miss and invalidation | `rds`, `dynamodb`, `redis-cache-patterns`, `redis-ttl`, `redis-rate-limiting` | `EXPAND` | DynamoDB access-pattern + indexes + queries; optional private RDS; cache test | `dynamodb` lab (proposed); `backup-dr` covers recovery/backup | Justify table/index choice and cost mode | 8–10 h | L4-M3, L2-M4 |
| L4-M5 | Messaging and workflow orchestration | Build SQS/SNS/EventBridge/Step Functions flows with retries, DLQ, idempotency and tracing | `sqs-sns`, `step-functions` | `EXPAND` | API/Lambda → SQS → Lambda → SNS; force failure; DLQ/redrive; idempotency | `step-functions` lab (existing) | Demonstrate retry/DLQ and recovery | 8–10 h | L4-M3, L2-M2 |
| L4-M6 | Security, observability and operations | Manage secrets/keys; dashboards/alarms; CloudTrail/Config; controlled failure + runbook | `kms`, `cloudtrail`, `backup-dr`, `observability-slo-tracing`, `security-threat-modeling` | `EXPAND` | Secret retrieval via role + dashboard/alarm + audit check + incident runbook | `backup-dr` lab (existing) | Explain detection, response and recovery | 8–10 h | L4-M1…M5 |
| L4-M7 | Infrastructure as Code and delivery | Rebuild a lab in IaC; add validation/pipeline; prove safe change and rollback | `ci-cd-blue-green-canary`, `ecs-eks` | `EXPAND` | IaC rebuild + lint/validate + pipeline + rollback demo | `lab-aws-ecs-service-blue-green`, `ci-cd-blue-green-canary` (existing) | Repeatable deploy + clean destroy | 8–10 h | L4-M3…M6 |
| L4 Capstone | Production-style AWS workload | Deploy, test, explain, operate and destroy a URL shortener or notification service | `hld-url-shortener`, `hld-notification-system` | `EXPAND` (capstone is a project) | End-to-end deployment with IaC, observability, DR/backup, cost estimate, ADRs | Combine existing labs | 10-minute walkthrough + teardown evidence | 12–16 h | L4-M1…M7 |
| L4 Gate | Working, observable, affordable system | Deployment + IaC + one failure/recovery test + cost/teardown evidence + walkthrough | — | — | Evidence pack | — | All six gate items | — | L4 Capstone |

## Level 5 — Advanced and Enterprise Architecture

| # | Curriculum topic | Learning objective | Existing slug(s) | Class | Practical exercise | AWS lab | Assessment | Time | Prereqs |
|---|---|---|---|---|---|---|---|---|---|
| L5-M1 | High availability and disaster recovery | Choose multi-AZ/multi-region, active-active/passive, RTO/RPO and prove recovery | `backup-dr` | `EXPAND` (+ new `ha-dr-strategy`) | Multi-region design + RTO/RPO table + failover sequence + runbook | Optional multi-region lab (expensive; tabletop only) | Defend cost/complexity/recovery trade-offs | 6–8 h | L4-M4, L4-M6 |
| L5-M2 | Enterprise organisation and governance | Design a multi-account landing zone, SCPs, guardrails, central logging and account vending | — | `ADD` → `aws-organizations-landing-zone` | Landing-zone diagram + account matrix + guardrail catalogue + exception process | None (design only) | Review a guardrail that blocks a risky change | 6–8 h | L5-M1, L4-M6 |
| L5-M3 | Security architecture | Threat-model, controls matrix, zero-trust/workload identity, key rotation, data classification, supply chain | `security-threat-modeling`, `oauth-oidc-jwt`, `ssrf-secrets-injection` | `EXPAND` (+ new `security-architecture-review`) | Threat model + control matrix + residual-risk register + review checklist | None | Justify preventive/detective/corrective controls | 6–8 h | L5-M1, L2-M5 |
| L5-M4 | Migration and modernisation | Apply the 7 Rs, strangler pattern, migration waves, cutover/rollback and legacy integration | `build-buy-cost-reliability-tradeoffs` | `ADD` → `migration-modernization` | Legacy three-tier migration plan + waves + risk register + ADRs | None | Defend rehost vs replatform vs refactor under constraints | 6–8 h | L5-M1, L5-M3 |
| L5-M5 | Cost and performance architecture | Build a three-tier cost model, find sensitivities, propose and quantify optimisations | `cost-optimization`, `build-buy-cost-reliability-tradeoffs`, `load-testing-capacity` | `EXPAND` (+ new `cost-model`) | Cost model at 3 traffic levels + sensitivity analysis + optimisation ADR | None | Show trade-offs, not just savings | 6–8 h | L5-M1, L4-M7 |
| L5-M6 | Architecture leadership and executive communication | Present options, risks, cost and phased delivery; align stakeholders; manage debt/deprecation | `architecture-review`, `promotion-packet-star-stories` (career, not architecture) | `ADD` → `architecture-leadership` | 15-minute proposal + decision log + exec brief + review under changed constraints | None | Stakeholder can decide; risk is explicit | 6–8 h | L5-M2…M5 |
| L5 Final capstone | Enterprise architecture package | Defend a complete multi-account/multi-region design with migration, DR, security, cost and operations | `hld-*` (reference only) | `ADD` (project) | Full package + 15-minute presentation + Q&A | Optional design-only; no expensive deployment | Gate: business fit, cost, failure, recovery, residual risk, operability | — | L5-M1…M6 |

## Summary counts

| Class | Count |
|---|---|
| `EXISTING` | 1 |
| `EXPAND` | 21 (including 4 rows that also introduce a new sub-topic) |
| `ADD` | 8 |
| `OPTIONAL` | 0 |
| `ADVANCED` | 0 (L5 is the advanced tier; no separate deferral list) |
| Not classified (gate/capstone rows) | 4 |

Four rows are marked `EXPAND` but also introduce a new sub-topic (`idempotency-retries`, `ha-dr-strategy`, `security-architecture-review`, `cost-model`). Across all rows, 11 new topic IDs are proposed.

**New topic IDs proposed for a follow-up publication** (not added to the Master Syllabus in this branch, to avoid unverified content and duplicate risk):

`architecture-foundations`, `runtime-deployment-basics`, `idempotency-retries`, `requirements-capacity-estimation`, `architecture-decision-records`, `ha-dr-strategy`, `aws-organizations-landing-zone`, `security-architecture-review`, `migration-modernization`, `cost-model`, `architecture-leadership`.

**Existing slugs used by the track:** `cs-os-networking-foundations`, `process-lifecycle`, `streams`, `validation`, `error-handling`, `logging`, `config-management`, `api-design-contracts`, `indexes`, `query-tuning`, `replication-basics`, `partitioning`, `select`, `joins`, `module-boundaries`, `sqs-sns`, `consistency-availability-tradeoffs`, `load-testing-capacity`, `build-buy-cost-reliability-tradeoffs`, `redis-cache-patterns`, `security-threat-modeling`, `oauth-oidc-jwt`, `ssrf-secrets-injection`, `observability-slo-tracing`, `hld-url-shortener`, `hld-notification-system`, `hld-file-storage`, `hld-booking-system`, `hld-payment-system`, `hld-distributed-rate-limiter`, `architecture-review`, `iam`, `kms`, `cloudtrail`, `vpc`, `ec2`, `s3`, `lambda`, `api-gateway`, `ecs-eks`, `rds`, `dynamodb`, `redis-ttl`, `redis-rate-limiting`, `step-functions`, `backup-dr`, `cost-optimization`, `ci-cd-blue-green-canary`, `promotion-packet-star-stories`.

**Lab coverage:** 8 of 26 Solution Architect roadmap topics already have enriched labs. Proposed new labs: `iam`, `ec2`, `s3`, `rds`, `dynamodb`, `sqs-sns` — the same `EnrichedHandsOnLab` shape, one per service, with cost, safety and cleanup fields.