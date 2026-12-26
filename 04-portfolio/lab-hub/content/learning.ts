export type Term = { term: string; meaning: string };
export type Task = { id: string; title: string; done: boolean };

export const terms: Term[] = [
  {
    "term": "FR vs. NFR",
    "meaning": "Functional Requirement = what the system does (get a quote, wire payout). Non-Functional Requirement = how well it works (speed, uptime, security, 6-mo deadline, cost)."
  },
  {
    "term": "ASR (Architecturally Significant Requirement)",
    "meaning": "The 3\u20134 requirements that actually force major structural decisions (e.g., \"6-mo MVP\", \"5\u201310 new device types/mo\", \"US now, Canada in 3 yrs\" \u2014 not UI colors)."
  },
  {
    "term": "SAD vs. SARR",
    "meaning": "SAD (Solution Architecture Document) = blueprint for building a system. SARR (Solution Architecture Assessment Report) = audit report listing an existing system's risks & fixes."
  },
  {
    "term": "ADR (Architecture Decision Record)",
    "meaning": "Short 1-page record of a key decision: Context \u2192 Decision \u2192 Trade-Off (Gain vs. Sacrifice) \u2192 Rejected Alternative."
  },
  {
    "term": "C4 (L1, L2, L3)",
    "meaning": "Zoom-level diagrams (like Google Maps): L1 Context (users + external systems), L2 Container (apps, DBs, queues), L3 Component (modules inside one app)."
  },
  {
    "term": "WBS (Work Breakdown Structure)",
    "meaning": "Breaking a project (e.g., 6-month MVP) into phased milestones, workstreams, and rough weeks/team size so leadership knows how it gets built."
  },
  {
    "term": "TCO vs. ROI",
    "meaning": "TCO (Total Cost of Ownership) = build + cloud + maintenance cost over years. ROI (Return on Investment) = business value earned vs. cost spent."
  },
  {
    "term": "SLA / SLO / SLI",
    "meaning": "SLI = actual measured metric (99.92% success); SLO = internal target (99.9%); SLA = external legal promise (99.5%, always looser than SLO)."
  },
  {
    "term": "RPO vs. RTO",
    "meaning": "RPO (Recovery Point Objective) = max data loss allowed (e.g., 5 mins). RTO (Recovery Time Objective) = max downtime allowed to recover (e.g., 15 mins)."
  },
  {
    "term": "Idempotency",
    "meaning": "Safely retrying the exact same request twice (e.g., wire payout or order create) executes the action only once, using a unique Idempotency-Key."
  },
  {
    "term": "Circuit Breaker",
    "meaning": "Stops calling a failing external API for a cooldown window (Closed \u2192 Open \u2192 Half-Open) so slow timeouts don't exhaust threads and crash your server."
  },
  {
    "term": "Blue-Green / Canary / Feature Flags",
    "meaning": "Zero-downtime release methods: Blue-Green swaps two full environments; Canary shifts 5% \u2192 100% traffic gradually; Feature Flags toggle behavior at runtime without redeploying."
  },
  {
    "term": "Sync vs. Async",
    "meaning": "Sync = caller waits for immediate response (REST). Async = drop message in queue (SQS) and return fast while a worker processes it in the background."
  },
  {
    "term": "DLQ (Dead Letter Queue)",
    "meaning": "Side queue where repeatedly failing / malformed (\"poison\") messages move after N retries so they don't block normal traffic forever."
  },
  {
    "term": "Transactional Outbox",
    "meaning": "Save your DB change AND an \"event to publish\" row inside the same DB transaction, then let a worker/CDC publish it to SQS/Kafka \u2014 prevents DB and queue going out of sync on crash."
  },
  {
    "term": "CQRS (Command Query Responsibility Segregation)",
    "meaning": "Separating heavy reads (search index or reporting read replica) from writes (main transactional DB) so heavy employer/BI reports never slow down live users."
  },
  {
    "term": "CAP Theorem",
    "meaning": "When a network partition occurs in a distributed datastore, you choose Consistency (error/block rather than serve stale data) OR Availability (serve possibly stale data)."
  },
  {
    "term": "Optimistic vs. Pessimistic Locking",
    "meaning": "Optimistic = check version/condition at write time (DynamoDB ConditionExpression or WHERE version = $v) and fail on collision. Pessimistic = lock the DB row upfront (SELECT FOR UPDATE)."
  },
  {
    "term": "Modular Monolith",
    "meaning": "One deployable app with strict internal module boundaries (no cross-module table joins) \u2014 fastest for a 6-month MVP, clean seams to extract services later."
  },
  {
    "term": "EDA (Event-Driven Architecture)",
    "meaning": "Independent components react asynchronously to state-change events (OrderInspected). Broker = decentralized pub/sub; Mediator = central workflow orchestrator."
  },
  {
    "term": "Strangler Fig + ACL",
    "meaning": "Replacing a legacy monolith slice-by-slice behind a routing proxy (Strangler Fig) using an Anti-Corruption Layer (ACL) translator so legacy mess doesn't leak into your clean new code."
  },
  {
    "term": "VPC / Private Subnet / VPC Endpoint",
    "meaning": "Your isolated AWS network (VPC), hiding apps & DBs off the public internet (Private Subnet), talking privately to S3/DynamoDB without paying NAT Gateway data charges (VPC Endpoint)."
  },
  {
    "term": "OAuth2 / OIDC (SSO / PKCE)",
    "meaning": "Delegating login to an Identity Provider like Keycloak (OIDC = authentication / who you are; OAuth2 = authorization / what you can access; PKCE = secure flow for browser SPAs)."
  },
  {
    "term": "Valet Key (Pre-Signed URL)",
    "meaning": "Issuing a short-lived, scoped S3 upload/download link so clients push heavy photos/videos straight to object storage instead of choking your API server."
  },
  {
    "term": "RAG + Guardrails / Prompt Injection",
    "meaning": "RAG (Retrieval-Augmented Generation) = retrieve authorized company docs (using pre-retrieval RBAC/ACL filters!) and pass them to an LLM so it answers from real facts. Guardrails = input/output filters blocking PII leaks and malicious text trying to hijack instructions (Prompt Injection)."
  }
];

export const initialTasks: Task[] = [
  {
    "id": "t-booking",
    "title": "Wire the booking demo into Docker + hub route",
    "done": false
  },
  {
    "id": "t-outbox",
    "title": "Containerize the outbox demo and wire its route",
    "done": false
  },
  {
    "id": "t-diagrams",
    "title": "Add one diagram per project and upload via GitHub commit",
    "done": false
  },
  {
    "id": "t-repos",
    "title": "Add public repo view; gate private repos behind login",
    "done": false
  },
  {
    "id": "t-vps",
    "title": "Provision VPS/free tier, reverse proxy + TLS, deploy hub",
    "done": false
  },
  {
    "id": "t-curate",
    "title": "Curate 10 daily notes into structured terms/tasks",
    "done": false
  }
];
