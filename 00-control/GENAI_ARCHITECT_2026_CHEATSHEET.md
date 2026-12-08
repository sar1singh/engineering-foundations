# ARCHITECT CHEAT SHEET #4 — 2026 ENTERPRISE GENAI & LLMOPS ARCHITECTURE
> **Format:** Plain-English decision tables for ₹65–90 LPA AI/Cloud Solutions Architect & Lead Backend loops.

---

## 1. Prompting vs. RAG vs. Fine-Tuning (First Question in Almost Every GenAI Loop)

| Approach | Use When | Avoid When | Cost & Latency |
|---|---|---|---|
| **Prompt Engineering + Structured Output** | Task needs reasoning/formatting over small input already in context | Knowledge base is large or changes daily | Lowest cost, fastest iteration |
| **RAG** *(Retrieval-Augmented Generation)* | Need grounded answers over **private, changing enterprise docs** with citations & ACLs | Task is purely style/tone adaptation or ultra-low-latency classification | Medium cost; best default for 90% of enterprise apps |
| **Fine-Tuning (`LoRA / QLoRA`)** | Need consistent domain tone, strict compact format, or distilling a frontier model into a small cheap model | Trying to inject frequently changing facts (stale immediately, still hallucinates!) | Highest engineering/eval cost; pair WITH RAG, don't replace RAG |

---

## 2. Production Enterprise RAG Blueprint (Where Naive Demos Break)

| Stage | Naive Tutorial Way *(Fails Interview)* | Production Architect Way *(Passes ₹70L+ Panel)* |
|---|---|---|
| **Ingestion & Chunking** | Fixed 500-char split on raw PDFs | Structure-aware chunking (headings/tables) + metadata (`tenant_id`, `role_acl`, `doc_version`, `updated_at`) + incremental delete/reindex on S3 events |
| **Retrieval** | Pure dense vector search only | **Hybrid Search** (BM25 exact keyword/IDs + dense vector) + **Cross-Encoder Reranker** (top-50 → top-5) |
| **Multi-Tenant Security (CRITICAL)** | Retrieve top-10 first, then filter unauthorized docs in app code *(leaks context / drops recall)* | **Pre-Retrieval Metadata ACL Filtering** inside the vector query (`WHERE tenant_id = X AND role IN user_roles`) — unauthorized chunks never leave DB |
| **Citations & Refusal** | Let LLM answer from general training memory | Strict grounding prompt + chunk citations + explicit **"I don't have enough verified context"** refusal path |

---

## 3. Enterprise LLM Gateway, FinOps & Reliability Patterns

| Pattern | Problem Solved | Concrete Mechanism |
|---|---|---|
| **Model Routing** | Sending simple classification/extraction to expensive frontier models | Route simple tasks → fast/cheap model (Haiku / Flash / small OSS); complex synthesis → frontier model |
| **Semantic Caching (Redis)** | Paying repeatedly for near-identical user queries | Embed query → check Redis vector similarity (`> 0.95`) scoped per `tenant_id + acl` → return cached answer in `<30ms` |
| **Per-Tenant Token Budgeting** | One noisy tenant or runaway agent loop blows up monthly LLM bill | Redis token-bucket rate limiter on **tokens/min + daily USD cap** per tenant + hard max-steps circuit breaker |
| **Provider Outage Fallback** | OpenAI / Bedrock throttling (`429`) or regional outage | Circuit breaker + automatic cross-region inference or secondary model provider fallback + SSE streaming |
| **Security & Guardrails** | Prompt injection (malicious text inside uploaded PDFs), PII leakage | Treat retrieved docs as **untrusted data**, strip/mask PII before LLM calls, run input/output guardrails (Bedrock Guardrails / NeMo), PrivateLink VPC endpoints |

---

## 4. Production Agentic Workflows & Automated CI Evals (2026 Differentiator)

| Pillar | What Interviewers Grill | Concrete Architect Answer |
|---|---|---|
| **Deterministic State Machine vs. Infinite Agent Loops** | *"What stops your AI agent from looping 50 times or corrupting data?"* | Use an explicit **checkpointed state machine** (Step Functions / LangGraph / DynamoDB state) with strict JSON Schema tool validation, allowlisted tools, and max-step/token circuit breakers. |
| **Human-in-the-Loop (HITL) Write Actions** | *"How do you safely let an agent trigger refunds, payouts, or DB mutations?"* | Require **Idempotency Keys** on all mutating tools; pause state machine in DynamoDB/SQS before destructive/financial actions and resume only on signed human approval webhook. |
| **MCP (`Model Context Protocol`)** | *"Where does MCP fit?"* | Standard **pluggable transport adapter** connecting agents to internal tools/data sources — never bypasses server-side auth, RBAC, or audit logging. |
| **CI/CD Evaluation Harness (LLMOps)** | *"How do you know a prompt or model upgrade didn't break accuracy?"* | Golden test dataset running automatically in GitHub Actions (**RAG Triad:** Context Relevance, Groundedness/Faithfulness, Answer Relevance via Ragas/DeepEval) + P95 latency & cost-per-1K-calls regression gate blocking bad deploys. |
