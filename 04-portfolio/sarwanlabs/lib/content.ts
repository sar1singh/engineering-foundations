export type ProjectType = "Micro-demo" | "Case study";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  type: ProjectType;
  year: string;
  problem: string;
  approach: string;
  outcomes: string[];
  stack: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "concurrent-seat-booking",
    title: "Concurrent Seat Booking",
    summary:
      "A comparison of three ways to hold a seat under parallel requests, with correctness measured instead of assumed.",
    type: "Micro-demo",
    year: "2026",
    problem:
      "A booking flow that checks availability and then writes can oversell when requests arrive in parallel. The invariant has to be enforced by the data layer, not by the application's ordering.",
    approach:
      "Model the same invariant three ways: a row-level lock, a conditional write, and a distributed TTL lock. Run them through the same parallel load and compare correctness, throughput, and contention.",
    outcomes: [
      "No-oversell behaviour measured under a parallel spike",
      "Trade-offs between throughput and lock contention documented",
      "A runnable comparison with a repeatable load script",
    ],
    stack: ["TypeScript", "PostgreSQL", "Redis", "Load tooling"],
    featured: true,
  },
  {
    slug: "outbox-resilience-observability",
    title: "Transactional Outbox and Observability",
    summary:
      "A small service that shows how to keep a database write and an event publish from disagreeing.",
    type: "Micro-demo",
    year: "2026",
    problem:
      "Writing a row and then publishing an event leaves a window where the commit succeeds and the publish fails. Consumers then miss or duplicate work depending on how it fails.",
    approach:
      "Write the event to an outbox table in the same transaction, relay it asynchronously, and add retries with a dead-letter path. Trace the whole loop through logs and metrics.",
    outcomes: [
      "Atomic write-and-record behaviour demonstrated",
      "Retry and dead-letter paths exercised deliberately",
      "A traceable path from request to consumer",
    ],
    stack: ["TypeScript", "PostgreSQL", "Queue", "Metrics"],
    featured: true,
  },
  {
    slug: "governed-rag-llm-gateway",
    title: "Governed RAG and LLM Gateway",
    summary:
      "A retrieval-and-generation sketch with access control, evaluation points, and a gateway boundary.",
    type: "Micro-demo",
    year: "2026",
    problem:
      "A RAG answer is only useful if the right content is retrieved and the system can show why it chose it. Ungoverned retrieval also leaks context that the user should not see.",
    approach:
      "Separate retrieval, authorization, and generation behind a gateway. Add evaluation cases before tuning prompts, and log enough to explain a response without logging sensitive content.",
    outcomes: [
      "Authorization checked before retrieval",
      "Evaluation cases define what a good answer means",
      "A gateway boundary that keeps providers replaceable",
    ],
    stack: ["TypeScript", "RAG", "Evaluation", "Gateway"],
    featured: true,
  },
  {
    slug: "automotive-digital-retail",
    title: "US Enterprise Automotive Digital Retail",
    summary:
      "A case study on product, catalog, and order flows for a high-throughput digital retail platform.",
    type: "Case study",
    year: "2023-2026",
    problem:
      "Retail digital channels have to keep catalog, pricing, and order flows consistent while volume and change velocity grow. The hard part is the boundaries between teams and systems, not the UI.",
    approach:
      "Start from the invariants that must hold across catalog, pricing, and orders. Define API contracts, use events for fan-out, and sequence migration so each step can be rolled back.",
    outcomes: [
      "Contracts and failure behaviour documented end to end",
      "Migration path and rollback considered before build",
      "Capacity and cost assumptions made explicit",
    ],
    stack: ["AWS", "TypeScript/Node", "Event-driven", "Data modelling"],
  },
  {
    slug: "wealth-platform-microservices",
    title: "Wealth Platform: Microservices and Event-Driven Core",
    summary:
      "A case study on splitting a wealth platform into services with a clear event-driven core.",
    type: "Case study",
    year: "2021-2022",
    problem:
      "A monolith can be the right call for a long time. Splitting too early adds distributed failure modes without solving the business problem.",
    approach:
      "Identify the seams by business capability and change rate, then move one seam at a time with a compatible contract and a clear rollback path.",
    outcomes: [
      "Service boundaries tied to capabilities, not technical layers",
      "Event contracts versioned and treated as public",
      "Rollback and reconciliation paths designed in",
    ],
    stack: ["Node.js", "Microservices", "Events", "Data"],
  },
  {
    slug: "university-fee-payments",
    title: "University Fee & Merchant Payments Platform",
    summary:
      "A case study on fee collection and merchant payments with reconciliation at the centre.",
    type: "Case study",
    year: "2019-2020",
    problem:
      "Money movements and settlements have to reconcile exactly. A missing or duplicated payment is not a display bug; it is a trust and compliance problem.",
    approach:
      "Model payments as immutable records with explicit states, use idempotent commands, and reconcile against the source of truth rather than assuming a response is final.",
    outcomes: [
      "Idempotent commands for retries and double submits",
      "Reconciliation as a first-run job, not an afterthought",
      "Failure states made visible to operations",
    ],
    stack: ["Node.js", "Payments", "Reconciliation", "SQL"],
  },
];

export const experience = [
  {
    when: "2021 — Present",
    title: "Lead Software Engineer",
    detail:
      "Architecture and delivery lead for distributed backend platforms: AWS, TypeScript/Node, event-driven systems, and operational readiness. I work with teams on requirements, trade-offs, and the decisions that outlive a single release.",
  },
  {
    when: "2018 — 2021",
    title: "Senior Software Engineer",
    detail:
      "API design, data modelling, and cloud delivery. Focused on making contracts explicit and failures observable before they become incidents.",
  },
  {
    when: "2016 — 2018",
    title: "Software Engineer",
    detail:
      "Backend services and relational data, with a strong focus on production support and the unglamorous work that keeps systems operable.",
  },
];

export const writingTopics = [
  "A short ADR template that survives review",
  "Why queues need a dead-letter strategy",
  "Capacity estimates that stay useful",
  "Designing for the failure you can test",
];
