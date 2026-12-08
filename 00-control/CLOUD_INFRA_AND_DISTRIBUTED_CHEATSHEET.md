# ARCHITECT CHEAT SHEET #3 — CLOUD INFRA, DISTRIBUTED SYSTEMS & AI-ERA CODE REVIEW
> **Format:** Plain-English trade-off tables for ₹60–90 LPA Architect & Lead Backend loops (zero long articles).

---

## 1. Messaging & Streaming Trade-Offs (SQS vs SNS vs Kafka)

| Tool | Best Use Case | Strengths | Key Trade-Offs / When NOT to Use |
|---|---|---|---|
| **AWS SQS** *(Queue)* | Point-to-point async work queues (PDF jobs, webhooks, retries) | Serverless, zero ops, native DLQ, scales to zero, FIFO optional | Single consumer group; no multi-consumer event replay after deletion |
| **AWS SNS + SQS** *(Fan-Out)* | Broadcast 1 event to 2–5 independent services | Managed, cheap, each subscriber gets its own SQS queue + DLQ | No ordered log replay from 7 days ago; not built for high-volume stream analytics |
| **Apache Kafka** *(Event Log)* | High-throughput event streaming, **multi-consumer replay**, CDC, real-time analytics | Partition ordering, durable replayable log, massive throughput | Heavy ops/cost (MSK/brokers, partition rebalancing, consumer lag tuning) — **overkill for small CRUD apps** |

---

## 2. Compute & Container Trade-Offs (Lambda vs ECS vs Kubernetes)

| Platform | Best Use Case | Strengths | Key Trade-Offs |
|---|---|---|---|
| **AWS Lambda** | Spiky/event-driven workloads, SQS/S3 triggers, low-to-medium APIs | Pay-per-request (scales to \$0), zero server patching, instant scale | 15-min max timeout, cold starts, expensive at steady high-CPU 24/7 load |
| **Docker + AWS ECS / Fargate** | Steady microservices, long-running workers, WebSockets | Simple AWS-native containers, no control-plane headache, predictable cost | Less portable/customizable than K8s for huge multi-cloud orgs |
| **Kubernetes (`EKS` / `k3s`)** | Large orgs (`20+` services), custom autoscaling/GPU workloads, multi-cloud portability | Industry standard, Helm/GitOps, rich service mesh/GPU scheduling | High control-plane cost (`EKS` + NAT + nodes) and steep ops burden — **never propose K8s blindly for a small MVP** |

---

## 3. Data Storage & Caching Trade-Offs (SQL vs DynamoDB vs MongoDB vs Redis)

| Store | Best Use Case | Scaling / Locking Superpower | Classic Interview Trap to Watch |
|---|---|---|---|
| **PostgreSQL / MySQL** | Financial ledgers, relational integrity, complex joins, ACID transactions | `SELECT FOR UPDATE` (pessimistic), `WHERE version = $v` (optimistic), `pgvector` for moderate RAG | Write-heavy single-primary bottleneck; know **composite indexes**, **N+1 queries**, and **Write Skew** under Snapshot Isolation |
| **Amazon DynamoDB** | Predictable key-value / high-throughput serverless workloads, idempotency tables, sessions | Single-digit ms at huge scale, native TTL, **`ConditionExpression`** atomic checks, Global Tables | Bad for ad-hoc joins/analytics; **Hot Partition** throttling if Partition Key has low cardinality |
| **MongoDB** | Flexible/evolving nested JSON documents (catalogs, CMS, user profiles) | Schema flexibility, horizontal sharding | Weak fit for strict multi-entity financial ledgers compared to Postgres |
| **Redis / ElastiCache** | Low-latency caching, distributed seat locks (`SET NX PX`), rate limiting, LLM semantic cache | Sub-ms in-memory speed, atomic Lua scripts | **Not a source of truth** (eviction/failover risk); cache stampede, invalidation, and hot-key saturation |

---

## 4. AWS Networking, Security & FinOps Essentials (5-Min Whiteboard Checklist)

| Area | Must-Know Building Blocks | High-Signal Architect Line |
|---|---|---|
| **Networking** | `VPC` → Public Subnets (`ALB`, `NAT GW`) vs Private Subnets (`App`, `DB`) · `VPC Endpoints` / `PrivateLink` | *"Keep apps and DBs strictly in private subnets; use Gateway VPC Endpoints for S3/DynamoDB so we don't burn NAT Gateway data-transfer charges."* |
| **Security & Auth** | `OAuth2 / OIDC` (`PKCE` for SPAs), `IAM` least privilege, `KMS` envelope encryption (`CMK`), `WAF`, `Secrets Manager` | *"Encrypt PII with regional AWS KMS CMKs in `ap-south-1` so raw Indian PII stays compliant with India DPDP data residency."* |
| **Resilience & DR** | Multi-AZ (handles rack/AZ outage) vs Multi-Region Active-Passive (Pilot Light / Warm Standby) vs Active-Active | *"State explicit RPO/RTO first — Multi-Region Active-Active triples cost and adds write-conflict complexity."* |
| **Observability** | **3 Pillars:** Structured Logs (CloudWatch) + Metrics (**Prometheus/Grafana** — p50/p95/p99, error %, queue depth) + Distributed Traces (**OpenTelemetry** `correlation-id`) | *"Instrument p99 latency, DLQ depth, and external dependency error rates before tuning anything."* |

---

## 5. 2026 AI-Era Code Review & Design Audit Rubric (Heavy Interview Topic!)
*When AI writes 60–80% of boilerplate code, Lead/Architects are hired to catch what AI misses:*

| Review Dimension | What AI-Generated Code Commonly Breaks | What You Check as an Architect |
|---|---|---|
| **1. Concurrency & Idempotency** | Classic check-then-act race conditions; missing `Idempotency-Key` on retries | Atomic DB constraints (`UNIQUE`, `ConditionExpression`, `FOR UPDATE`), safe duplicate-message handling |
| **2. Security & AuthZ** | Missing tenant/owner checks (**IDOR**), raw SQL/prompt injection, secrets or PII in logs | Strict server-side RBAC/tenant scoping on every query, parameterized SQL, zero PII in telemetry |
| **3. Performance & Runtime** | N+1 DB loops inside `forEach`, unbounded `SELECT *`, blocking Node.js event loop (heavy sync JSON/regex) | Bounded pagination (cursor-based), batch queries, timeouts on every outbound HTTP call |
| **4. Hallucinated / Bloated Deps** | Invented package names, outdated APIs, unnecessary heavy libraries | Verify package provenance, minimal dependencies, strict TypeScript types (zero `any` escape hatches) |
| **5. Architecture & Cost Drift** | Bypassing module boundaries, calling LLMs where deterministic regex/SQL works, missing circuit breakers | Enforce clean SOLID/Adapter seams, deterministic-first logic, explicit token/cloud cost caps |
