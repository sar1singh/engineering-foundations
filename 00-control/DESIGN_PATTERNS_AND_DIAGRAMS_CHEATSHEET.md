# ARCHITECT CHEAT SHEET #2 — SOLID, DESIGN PATTERNS & ARCHITECTURE DIAGRAMS
> **Format:** Plain-English 1-page reference tables (zero long articles). Pair with [B1_TOP25_JARGON_CHEATSHEET.md](B1_TOP25_JARGON_CHEATSHEET.md).

---

## 1. SOLID Principles (How Interviewers Test Them in TypeScript / Node.js)

| Letter | Principle | Plain-English Rule | Real TypeScript Interview Example |
|---|---|---|---|
| **S** | **Single Responsibility** | A class/module has **one reason to change**. | Split `OrderService` (business rules) from `OrderRepository` (DB) and `ReceiptNotifier` (email/SQS). |
| **O** | **Open / Closed** | Add new behavior by **adding a new class**, not editing giant `if/else` blocks. | Add `UpiPaymentStrategy` implementing `PaymentStrategy` without editing `CheckoutService`. |
| **L** | **Liskov Substitution** | Any subclass/implementation must be safely swappable without surprising errors. | `InMemoryLock` and `RedisLock` both obey the exact same `acquire() → boolean` contract. |
| **I** | **Interface Segregation** | Keep interfaces small and role-specific — don't force unused methods. | Split `ReadOnlyPortfolioRepo` (for Nominees) from `MutablePortfolioRepo` (for Owners). |
| **D** | **Dependency Inversion** | High-level business logic depends on **interfaces**, not concrete AWS/DB SDKs. | `BookingService` takes `EventBus` interface → swap `SqsEventBus` / `KafkaEventBus` / `MockBus` cleanly. |

---

## 2. Top 12 Real-World Design Patterns (Skip Academic Textbook Fluff)

### A. Code-Level (GoF) — Used Inside Microservices & LLD Rounds
| Pattern | Problem It Solves | Plain-English Trigger ("When I Use It") |
|---|---|---|
| **Strategy** | Giant `if/else` or `switch` for interchangeable algorithms | Swapping payment providers (Stripe/UPI), pricing rules, or LLM model routers at runtime. |
| **Factory** | Complex object creation scattered everywhere | Centralizing creation of the right `EventBus` (`SQS` vs `Kafka`) or `LockProvider` from env config. |
| **Adapter** | Wrapping a messy third-party SDK behind your clean interface | Wrapping AWS SDK / Morningstar / Anthropic / MCP behind your own `LlmProvider` interface. |
| **Repository** | Keeping raw SQL / DynamoDB queries out of business logic | `BookingRepository` hides Postgres `FOR UPDATE` or DynamoDB `ConditionExpression` details. |
| **Decorator** | Adding cross-cutting behavior without modifying core class | Wrapping `LlmClient` with `CachingLlmDecorator` → `RateLimitDecorator` → `LoggingDecorator`. |
| **Chain of Responsibility** | Ordered pipeline of checks where any step can short-circuit | Request/AI Guardrail chain: `AuthCheck → RateLimit → PiiMasker → PromptInjectionFilter → Handler`. |
| **State** | Complex status transitions (`PENDING → PAID → CONFIRMED`) | Enforcing legal order/booking/agent states so an already `CONFIRMED` order can never jump back to `PENDING`. |
| **Observer / Pub-Sub** | Decoupling "something happened" from downstream side effects | `OrderConfirmed` event notifies email, analytics, and audit workers independently. |

### B. Distributed Architecture Patterns — Used in HLD & Failure-Mode Rounds
| Pattern | Problem It Solves | Plain-English Trigger |
|---|---|---|
| **Transactional Outbox** | DB write succeeds, then Kafka/SQS publish crashes | Write business row + `outbox_events` row in the **same DB transaction**; background relay publishes reliably. |
| **Saga (Orchestration / Choreography)** | Multi-service workflow without slow 2PC locks | Reserve seat → charge card → issue ticket; if card fails, run **compensating action** (release seat). |
| **Circuit Breaker + Bulkhead** | One slow downstream API crashes your whole server | Trip breaker open after N failures (`Closed → Open → Half-Open`); isolate thread/connection pools per dependency. |
| **Strangler Fig + ACL** | Replacing legacy monolith with zero big-bang downtime | Put routing proxy in front, peel off one domain at a time, isolate legacy schemas via an Anti-Corruption Layer (`ACL`). |

---

## 3. Architecture Diagrams — Exact "When to Draw Which" Guide

| Diagram | Zoom Level | What Goes Inside | When to Draw in an Interview |
|---|---|---|---|
| **C4 Level 1 (Context)** | 30,000 ft | Users/actors + **1 box for your system** + external systems (Payment GW, IdP, LLM API) | **First 3 minutes** of every HLD round to lock scope & trust boundaries. |
| **C4 Level 2 (Container)** | 10,000 ft | Web/API apps, microservices, DBs, Redis, SQS/Kafka, S3, with sync/async arrows + VPC/Auth labels | **Core 15-minute HLD diagram** — main artifact interviewers evaluate. |
| **C4 Level 3 (Component)** | 1,000 ft | Internal modules inside **one** service (Controller → Service → Strategy → Repository) | Only when asked to zoom into **one tricky service** (LLD / machine coding). |
| **Sequence Diagram** | Time-ordered | Step-by-step arrows across actors/services showing **race conditions, timeouts & retries** | **Killer move** for concurrency (seat locking), OAuth2/PKCE, Sagas, and idempotency flows. |
| **State Machine Diagram** | Lifecycle | Valid states + allowed transitions (`HOLD → PAYING → CONFIRMED / EXPIRED`) | Mandatory for bookings, payments, orders, and Human-in-the-Loop AI agents. |
| **Deployment / Cloud View** | Infrastructure | AWS Region, Multi-AZ VPC, Public vs Private Subnets, ALB, NAT/VPC Endpoints, KMS, IAM | Whenever asked about **security, HA/DR, RPO/RTO, or AWS cost (FinOps)**. |
| **ER / Data Access View** | Storage | Tables/PK/SK/GSIs, indexes, sharding key, TTL, and read/write access patterns | Whenever asked about **hot keys, write scaling, or SQL vs DynamoDB**. |
