export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  problem: string;
  approach: string;
  outcomes: string[];
  stack: string[];
  provenance: string;
  evidence: string;
  evidenceNote: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "concurrent-seat-booking",
    title: "Concurrent Seat Booking",
    summary:
      "A design comparison of three ways to hold a seat under parallel requests, and the invariant each one protects.",
    year: "2026",
    problem:
      "A booking flow that checks availability and then writes can oversell when requests arrive in parallel. The invariant has to be enforced by the data layer, not by the application's ordering.",
    approach:
      "Model the same invariant three ways: a row-level lock, a conditional write, and a distributed TTL lock. Compare the correctness argument, the contention profile, and the failure modes of each.",
    outcomes: [
      "Three strategies modelled side by side: row lock, conditional write, distributed TTL lock",
      "The invariant each strategy protects, and where each one breaks",
      "The trade-off space between correctness, throughput, and contention",
    ],
    stack: ["TypeScript", "PostgreSQL", "Redis", "Load tooling"],
    provenance:
      "Original synthetic scenario — not based on an employer, client, or internal source.",
    evidence: "Design only",
    evidenceNote:
      "No repository, tests, deployment, or measurements are linked. This is an architecture exercise; the comparison is a design argument, not a benchmark.",
    featured: true,
  },
  {
    slug: "outbox-resilience-observability",
    title: "Transactional Outbox and Observability",
    summary:
      "A design for keeping a database write and an event publish from disagreeing, including the failure paths in between.",
    year: "2026",
    problem:
      "Writing a row and then publishing an event leaves a window where the commit succeeds and the publish fails. Consumers then miss or duplicate work depending on how it fails.",
    approach:
      "Write the event to an outbox table in the same transaction, relay it asynchronously, and add retries with a dead-letter path. Trace the loop from request to consumer and make each failure visible.",
    outcomes: [
      "The outbox pattern and the atomic write it relies on",
      "Relay, retry, and dead-letter paths mapped as failure modes",
      "How a trace connects a request to a consumer",
    ],
    stack: ["TypeScript", "PostgreSQL", "Queue", "Metrics"],
    provenance:
      "Original synthetic scenario — not based on an employer, client, or internal source.",
    evidence: "Design only",
    evidenceNote:
      "No repository, tests, deployment, or measurements are linked. This is an architecture exercise; the paths are designed, not executed here.",
    featured: true,
  },
  {
    slug: "governed-rag-llm-gateway",
    title: "Governed RAG and LLM Gateway",
    summary:
      "A design for retrieval and generation with authorization, evaluation points, and a gateway boundary.",
    year: "2026",
    problem:
      "A RAG answer is only useful if the right content is retrieved and the system can show why it chose it. Ungoverned retrieval also leaks context that the user should not see.",
    approach:
      "Separate retrieval, authorization, and generation behind a gateway. Define evaluation cases before tuning prompts, and log enough to explain a response without logging sensitive content.",
    outcomes: [
      "Where authorization sits relative to retrieval",
      "Evaluation cases as a definition of a good answer",
      "A gateway boundary that keeps providers replaceable",
    ],
    stack: ["TypeScript", "RAG", "Evaluation", "Gateway"],
    provenance:
      "Original synthetic scenario — not based on an employer, client, or internal source.",
    evidence: "Design only",
    evidenceNote:
      "No repository, tests, deployment, or measurements are linked. This is an architecture exercise; evaluation design is described, not run here.",
    featured: true,
  },
  {
    slug: "automotive-digital-retail",
    title: "Automotive Digital Retail: Catalog, Pricing, and Orders",
    summary:
      "A reconstructed scenario for keeping catalog, pricing, and order flows consistent while change velocity grows.",
    year: "2026",
    problem:
      "Retail digital channels have to keep catalog, pricing, and order flows consistent while volume and change velocity grow. The hard part is the boundaries between teams and systems, not the UI.",
    approach:
      "Start from the invariants that must hold across catalog, pricing, and orders. Define API contracts, use events for fan-out, and sequence migration so each step can be rolled back.",
    outcomes: [
      "Catalog, pricing, and order invariants and the boundaries between them",
      "API contracts and event fan-out for change",
      "A migration sequence with rollback and reconciliation points",
    ],
    stack: ["AWS", "TypeScript/Node", "Event-driven", "Data modelling"],
    provenance:
      "Reconstructed educational scenario — not a description of a specific employer, client, or engagement.",
    evidence: "Design only",
    evidenceNote:
      "No repository, tests, deployment, or measurements are linked. This is a reconstructed scenario used to reason about boundaries and migration; it is not production work.",
  },
  {
    slug: "wealth-platform-microservices",
    title: "Wealth Platform: Service Boundaries and an Event-Driven Core",
    summary:
      "A reconstructed scenario for splitting a platform into services with a clear event-driven core.",
    year: "2026",
    problem:
      "A monolith can be the right call for a long time. Splitting too early adds distributed failure modes without solving the business problem.",
    approach:
      "Identify the seams by business capability and change rate, then move one seam at a time with a compatible contract and a clear rollback path.",
    outcomes: [
      "Boundaries by business capability and change rate",
      "Versioned event contracts treated as public interfaces",
      "Rollback and reconciliation paths designed in",
    ],
    stack: ["Node.js", "Microservices", "Events", "Data"],
    provenance:
      "Reconstructed educational scenario — not a description of a specific employer, client, or engagement.",
    evidence: "Design only",
    evidenceNote:
      "No repository, tests, deployment, or measurements are linked. This is a reconstructed scenario used to reason about service boundaries; it is not production work.",
  },
  {
    slug: "university-fee-payments",
    title: "University Fee Collection: Payments and Reconciliation",
    summary:
      "A reconstructed scenario for fee collection and merchant payments with reconciliation at the centre.",
    year: "2026",
    problem:
      "Money movements and settlements have to reconcile exactly. A missing or duplicated payment is not a display bug; it is a trust and compliance problem.",
    approach:
      "Model payments as immutable records with explicit states, use idempotent commands, and reconcile against the source of truth rather than assuming a response is final.",
    outcomes: [
      "Immutable payment records and explicit states",
      "Idempotent commands for retries and double submits",
      "Reconciliation as a first-class job",
    ],
    stack: ["Node.js", "Payments", "Reconciliation", "SQL"],
    provenance:
      "Reconstructed educational scenario — not a description of a specific employer, client, or engagement.",
    evidence: "Design only",
    evidenceNote:
      "No repository, tests, deployment, or measurements are linked. This is a reconstructed scenario used to reason about payments and reconciliation; it is not production work.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllSlugs(): string[] {
  return projects.map((project) => project.slug);
}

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
