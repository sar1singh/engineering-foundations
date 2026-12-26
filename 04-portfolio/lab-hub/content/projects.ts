// Generated from project markdown. NDA-safe content only.
export type Project = {
  slug: string; title: string; summary: string; demo_type: string;
  status: string; featured: boolean; order: number; stack: string[]; year: string;
  problem: string; approach: string; outcomes: string[]; nda_safe: boolean; repo_url?: string; live_url?: string; client_name?: string;
};

export const projects: Project[] = [
  {
    "title": "Concurrent Seat Booking",
    "summary": "TypeScript booking service comparing Postgres FOR UPDATE, DynamoDB ConditionExpression, and a Redis TTL lock under a 50-parallel stress test behind an Nginx load balancer.",
    "demo_type": "micro-demo",
    "status": "published",
    "featured": true,
    "order": 1,
    "stack": [
      "TypeScript",
      "PostgreSQL",
      "DynamoDB",
      "Redis",
      "Nginx",
      "k6"
    ],
    "year": "2026",
    "repo_url": "",
    "live_url": "",
    "problem": "Seat allocation must be exactly-once under concurrency; overselling is a business and trust failure.",
    "approach": "Model the same invariant three ways (row lock, conditional write, distributed TTL lock), then compare throughput, p95, and correctness under a 50-user k6 spike behind two Nginx replicas.",
    "outcomes": [
      "Deterministic no-oversell behavior measured, not assumed",
      "Clear trade-off between correctness cost and latency",
      "Reproducible one-command local run and load script"
    ],
    "nda_safe": true,
    "client_name": "",
    "slug": "concurrent-seat-booking"
  },
  {
    "title": "Transactional Outbox and Observability",
    "summary": "Transactional outbox with pluggable Kafka/Redpanda or SQS/SNS, circuit breaker, DLQ, OpenTelemetry traces, and a live Grafana dashboard exercised by a k6 load spike.",
    "demo_type": "micro-demo",
    "status": "published",
    "featured": true,
    "order": 2,
    "stack": [
      "Node.js",
      "TypeScript",
      "Kafka",
      "Redpanda",
      "AWS SQS",
      "OpenTelemetry",
      "Grafana",
      "k6"
    ],
    "year": "2026",
    "repo_url": "",
    "live_url": "",
    "problem": "Dual writes to a database and a broker lose or duplicate events; poison messages stall consumers.",
    "approach": "Write the outbox in the same transaction, relay asynchronously, add retries with backoff, a DLQ, and a circuit breaker; expose traces/metrics and watch them during a load spike.",
    "outcomes": [
      "At-least-once delivery with idempotency keys",
      "Visible backlog, retry, and DLQ signals",
      "Load-induced failure behavior documented"
    ],
    "nda_safe": true,
    "client_name": "",
    "slug": "outbox-resilience-observability"
  },
  {
    "title": "Governed RAG and LLM Gateway",
    "summary": "Multi-tenant pre-retrieval ACL RAG (pgvector + S3 + hybrid search) with prompt-injection/PII guardrails, Redis semantic cache, model routing/fallback, a HITL approval state machine, and an MCP adapter.",
    "demo_type": "micro-demo",
    "status": "published",
    "featured": true,
    "order": 3,
    "stack": [
      "TypeScript",
      "pgvector",
      "S3",
      "Redis",
      "MCP",
      "GitHub Actions"
    ],
    "year": "2026",
    "repo_url": "",
    "live_url": "",
    "problem": "RAG that ignores ACLs leaks data; ungoverned model calls cost too much and can fail silently.",
    "approach": "Filter at pre-retrieval by tenant/ACL, add guardrails and caching, route/fallback models, model approvals in a state machine, and an eval harness with a token-cost ledger.",
    "outcomes": [
      "ACL enforcement before retrieval, not after",
      "Cost and latency visible per request",
      "CI evals gate changes"
    ],
    "nda_safe": true,
    "client_name": "",
    "slug": "governed-rag-llm-gateway"
  },
  {
    "title": "US Enterprise Automotive Digital Retail",
    "summary": "NDA-safe case study on serverless backend architecture, DynamoDB conditional writes, and sync/async contract design for a large automotive retail platform.",
    "demo_type": "case-study",
    "status": "published",
    "featured": true,
    "order": 4,
    "stack": [
      "Node.js",
      "TypeScript",
      "AWS Lambda",
      "DynamoDB",
      "SQS",
      "CloudWatch",
      "Grafana"
    ],
    "year": "2023-2026",
    "repo_url": "",
    "live_url": "",
    "problem": "High write concurrency and async integrations risk data loss, duplicate effects, and unowned failures.",
    "approach": "Conditional writes for optimistic concurrency, idempotent workflows, a clear sync/async boundary, and CloudWatch/Grafana triage; client name withheld under NDA.",
    "outcomes": [
      "Conditional-write patterns applied to real workload shapes",
      "Async path isolated from synchronous latency",
      "Operational triage runbooks"
    ],
    "nda_safe": true,
    "client_name": "Withheld under NDA",
    "slug": "automotive-digital-retail"
  },
  {
    "title": "Wealth Platform: Microservices and Event-Driven Core",
    "summary": "Mutual fund microservices for SIP, lump-sum, redemptions, and goal portfolios, plus Morningstar NAV/rating cron pipelines and the Invest-the-Change event flow.",
    "demo_type": "case-study",
    "status": "published",
    "featured": true,
    "order": 5,
    "stack": [
      "Node.js",
      "TypeScript",
      "AWS Lambda",
      "MongoDB",
      "MySQL",
      "Kafka",
      "SQS",
      "SNS"
    ],
    "year": "2021-2022",
    "repo_url": "",
    "live_url": "",
    "problem": "Regulatory workflows and daily data feeds must be exact while supporting peak-day SIP bursts.",
    "approach": "Core fund APIs, nominee/compliance flows, scheduled NAV ingestion, and an event-driven spare-change feature with Lambda/SQS/SNS/Kafka; tuned Lambda for batch peaks.",
    "outcomes": [
      "Correct compliance and nominee flows",
      "Reliable daily data pipelines",
      "Scalable batch processing"
    ],
    "nda_safe": true,
    "client_name": "",
    "slug": "wealth-platform-microservices"
  },
  {
    "title": "University Fee & Merchant Payments Platform",
    "summary": "Led delivery of an 8-developer platform for university fee splits and scheduled reminders with native UPI SDK money flows.",
    "demo_type": "case-study",
    "status": "published",
    "featured": false,
    "order": 6,
    "stack": [
      "Node.js",
      "UPI SDK",
      "Docker",
      "Kubernetes",
      "MySQL"
    ],
    "year": "2019-2020",
    "repo_url": "",
    "live_url": "",
    "problem": "Fee splits, reminders, and payment reconciliation must stay consistent across banks and campuses.",
    "approach": "Squad delivery, UPI SDK integration, scheduled jobs, and release governance across US/UK/India stakeholders.",
    "outcomes": [
      "On-time delivery of an 8-dev squad",
      "Clear API and reconciliation design"
    ],
    "nda_safe": true,
    "client_name": "Withheld under NDA",
    "slug": "university-fee-payments"
  }
];
