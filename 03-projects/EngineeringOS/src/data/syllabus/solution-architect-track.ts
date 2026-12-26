export type TrackDimension = "knowledge" | "practice" | "implementation" | "interview";
export type ProgressMap = Record<string, Record<TrackDimension, number>>;

export type TrackTopic = {
  /** Stable module/topic id used for progress and prerequisite checks. */
  id: string;
  level: number;
  title: string;
  summary: string;
  /** Existing Master Syllabus slugs this curriculum reuses. Empty when the topic is proposed new. */
  topicSlugs: string[];
  /** Prerequisite topic ids (must be complete before this one is recommended). */
  prerequisites: string[];
  /** AWS catalog ids or enriched lab ids attached to this topic. */
  labIds: string[];
  /** Whether implementation evidence is required for completion. */
  requiresImplementation: boolean;
  estimatedMinutes: number;
};

export type TrackModule = {
  id: string;
  level: number;
  title: string;
  outcome: string;
  topics: TrackTopic[];
};

export type TrackLevel = {
  number: number;
  title: string;
  outcome: string;
  modules: TrackModule[];
  gate: string;
};

export type LabEntry = {
  id: string;
  title: string;
  level: number;
  topicId: string;
  /** Existing enriched lab id in EngineeringOS, when one exists. */
  existingLabId?: string;
  costNote: string;
  cleanupRequired: boolean;
};

export type PlanDay = {
  day: string;
  focus: string;
  minutes: number;
  resource: string;
  task: string;
  output: string;
  criteria: string;
};

export const solutionArchitectTrack: TrackLevel[] = [
  {
    number: 1,
    title: "Architecture and Engineering Foundations",
    outcome: "Reason about a small production service from requirements through components, network boundaries, data and deployment.",
    modules: [
      {
        id: "L1-M1",
        level: 1,
        title: "Architecture Foundations",
        outcome: "Explain and diagram a small production service; separate requirements from design decisions.",
        topics: [
          {
            id: "L1-M1",
            level: 1,
            title: "Architecture Foundations",
            summary: "Requirements vs NFRs, components/boundaries, request lifecycle, diagrams, failure points.",
            topicSlugs: [],
            prerequisites: [],
            labIds: [],
            requiresImplementation: true,
            estimatedMinutes: 180
          }
        ]
      },
      {
        id: "L1-M2",
        level: 1,
        title: "Networking for Architects",
        outcome: "Trace DNS → TCP/TLS → HTTP and reason about CIDR, subnets, SGs/NACLs, LBs and CDNs.",
        topics: [
          {
            id: "L1-M2",
            level: 1,
            title: "Networking for Architects",
            summary: "DNS, TCP/TLS, HTTP, CIDR, private/public subnets, NAT, SG vs NACL, LBs/CDNs.",
            topicSlugs: ["cs-os-networking-foundations"],
            prerequisites: ["L1-M1"],
            labIds: [],
            requiresImplementation: false,
            estimatedMinutes: 300
          }
        ]
      },
      {
        id: "L1-M3",
        level: 1,
        title: "Linux, Runtime and Deployment Basics",
        outcome: "Explain processes, containers, build vs runtime config, logs, signals and rollback.",
        topics: [
          {
            id: "L1-M3",
            level: 1,
            title: "Linux, Runtime and Deployment Basics",
            summary: "Containerise a Node API, health endpoint, logs, restart behaviour, image vs runtime config.",
            topicSlugs: [],
            prerequisites: ["L1-M1"],
            labIds: [],
            requiresImplementation: true,
            estimatedMinutes: 240
          }
        ]
      },
      {
        id: "L1-M4",
        level: 1,
        title: "Backend Architecture Refresher",
        outcome: "Design versioned APIs with validation, errors, idempotency, logs and tests.",
        topics: [
          {
            id: "L1-M4",
            level: 1,
            title: "Backend Architecture Refresher",
            summary: "OpenAPI contract, validation, error cases, structured logs, health endpoint, ADR.",
            topicSlugs: ["validation", "error-handling", "logging", "config-management", "api-design-contracts"],
            prerequisites: ["L1-M1"],
            labIds: [],
            requiresImplementation: true,
            estimatedMinutes: 300
          }
        ]
      },
      {
        id: "L1-M5",
        level: 1,
        title: "Data and Storage Foundations",
        outcome: "Choose relational vs key-value by access pattern and justify indexes, consistency and backups.",
        topics: [
          {
            id: "L1-M5",
            level: 1,
            title: "Data and Storage Foundations",
            summary: "ER/model design, indexes and query rationale, normalisation vs denormalisation, replication/partitioning, cache basics.",
            topicSlugs: ["indexes", "query-tuning", "replication-basics", "partitioning", "select", "joins"],
            prerequisites: ["L1-M1", "L1-M4"],
            labIds: [],
            requiresImplementation: true,
            estimatedMinutes: 300
          }
        ]
      },
      {
        id: "L1-M6",
        level: 1,
        title: "Cloud Fundamentals",
        outcome: "Map components to cloud categories, apply shared responsibility and identify cost drivers.",
        topics: [
          {
            id: "L1-M6",
            level: 1,
            title: "Cloud Fundamentals",
            summary: "IaaS/PaaS/SaaS/serverless, regions/AZs/edge, shared responsibility, HA vs DR, cost basics.",
            topicSlugs: ["iam", "vpc", "ec2", "s3", "rds", "lambda", "sqs-sns", "dynamodb"],
            prerequisites: ["L1-M2", "L1-M5"],
            labIds: [],
            requiresImplementation: false,
            estimatedMinutes: 240
          }
        ]
      }
    ],
    gate: "Explain the URL shortener in 5–7 minutes; trace DNS→DB; explain public/private networking; justify data model/index choices; name NFRs + 3 failure modes; show a working small API/container."
  },
  {
    number: 2,
    title: "Distributed Systems and Backend Architecture",
    outcome: "Design services that remain correct and useful under concurrency, latency, partial failure and growth.",
    modules: [
      {
        id: "L2-M1",
        level: 2,
        title: "Service Boundaries and Domain Modelling",
        outcome: "Choose modular monolith vs microservices with evidence; own boundaries and contracts.",
        topics: [
          {
            id: "L2-M1",
            level: 2,
            title: "Service Boundaries and Domain Modelling",
            summary: "Bounded contexts, ownership, coupling/cohesion, schema evolution, when not to use microservices.",
            topicSlugs: ["module-boundaries"],
            prerequisites: ["L1-M4", "L1-M5"],
            labIds: [],
            requiresImplementation: false,
            estimatedMinutes: 300
          }
        ]
      },
      {
        id: "L2-M2",
        level: 2,
        title: "Distributed Communication",
        outcome: "Explain and design delivery guarantees, ordering, outbox, DLQ and replay.",
        topics: [
          {
            id: "L2-M2",
            level: 2,
            title: "Distributed Communication",
            summary: "Queues/topics/pub-sub, at-most/at-least-once, ordering, backpressure, outbox, event contracts.",
            topicSlugs: ["sqs-sns", "consistency-availability-tradeoffs", "replication-basics"],
            prerequisites: ["L2-M1"],
            labIds: ["AWS-08"],
            requiresImplementation: true,
            estimatedMinutes: 300
          }
        ]
      },
      {
        id: "L2-M3",
        level: 2,
        title: "Reliability and Resilience",
        outcome: "Add bounded retries, idempotency, breakers, shedding and SLIs/SLOs.",
        topics: [
          {
            id: "L2-M3",
            level: 2,
            title: "Reliability and Resilience",
            summary: "Timeouts/backoff/jitter, circuit breakers, bulkheads, rate limits, idempotency, SLIs/SLOs.",
            topicSlugs: ["load-testing-capacity", "build-buy-cost-reliability-tradeoffs"],
            prerequisites: ["L2-M2"],
            labIds: ["AWS-05"],
            requiresImplementation: true,
            estimatedMinutes: 300
          }
        ]
      },
      {
        id: "L2-M4",
        level: 2,
        title: "Data at Scale",
        outcome: "Compare consistency models, sharding keys, caches and sagas for scale.",
        topics: [
          {
            id: "L2-M4",
            level: 2,
            title: "Data at Scale",
            summary: "Replication/consistency/quorum, strong vs eventual, partitioning, hot keys, cache strategies, sagas.",
            topicSlugs: ["consistency-availability-tradeoffs", "partitioning", "replication-basics", "redis-cache-patterns"],
            prerequisites: ["L2-M2", "L1-M5"],
            labIds: ["AWS-06"],
            requiresImplementation: true,
            estimatedMinutes: 300
          }
        ]
      },
      {
        id: "L2-M5",
        level: 2,
        title: "Security and Observability by Design",
        outcome: "Threat-model a system and design correlation IDs, logs, metrics, traces and actionable alerts.",
        topics: [
          {
            id: "L2-M5",
            level: 2,
            title: "Security and Observability by Design",
            summary: "Threat modelling, least privilege, OAuth2/OIDC/JWT concepts, secrets/encryption, observability, audit.",
            topicSlugs: ["security-threat-modeling", "oauth-oidc-jwt", "ssrf-secrets-injection", "observability-slo-tracing"],
            prerequisites: ["L2-M1", "L1-M6"],
            labIds: ["AWS-02"],
            requiresImplementation: false,
            estimatedMinutes: 300
          }
        ]
      }
    ],
    gate: "Produce and defend a resilient notification platform design: contracts, boundaries, data ownership, queue/retry/idempotency, failures, security/observability and 3 ADRs."
  },
  {
    number: 3,
    title: "High-Level Design and Architecture Decision-Making",
    outcome: "Convert ambiguous requirements into a defensible architecture with quantified NFRs, capacity assumptions, diagrams, trade-offs and an evolution plan.",
    modules: [
      {
        id: "L3-M1",
        level: 3,
        title: "Requirements and Capacity Estimation",
        outcome: "State assumptions and estimate QPS, storage, bandwidth, latency, RTO/RPO honestly.",
        topics: [
          {
            id: "L3-M1",
            level: 3,
            title: "Requirements and Capacity Estimation",
            summary: "Functional vs NFRs, peak/average/burst, QPS/storage/bandwidth/concurrency, latency budgets, RTO/RPO.",
            topicSlugs: ["load-testing-capacity", "build-buy-cost-reliability-tradeoffs"],
            prerequisites: ["L1-M1", "L1-M5"],
            labIds: [],
            requiresImplementation: false,
            estimatedMinutes: 300
          }
        ]
      },
      {
        id: "L3-M2",
        level: 3,
        title: "Core Architecture Patterns",
        outcome: "Select and combine LB/cache/CDN/gateway/replica/queue patterns for a requirement set.",
        topics: [
          {
            id: "L3-M2",
            level: 3,
            title: "Core Architecture Patterns",
            summary: "LB, cache, CDN, gateway, read replicas, partitioning, queues, event-driven, control vs data plane.",
            topicSlugs: ["caching-performance", "load-testing-capacity", "hld-url-shortener", "hld-notification-system"],
            prerequisites: ["L2-M3", "L2-M4"],
            labIds: [],
            requiresImplementation: false,
            estimatedMinutes: 300
          }
        ]
      },
      {
        id: "L3-M3",
        level: 3,
        title: "Case Studies",
        outcome: "Produce complete HLDs for four to five systems with NFRs, flows, failures and ADRs.",
        topics: [
          {
            id: "L3-M3",
            level: 3,
            title: "Case Studies",
            summary: "Four/five HLD case studies, capacity sheets, ADRs, review presentation, executive summary.",
            topicSlugs: ["hld-url-shortener", "hld-notification-system", "hld-file-storage", "hld-booking-system", "hld-payment-system", "hld-distributed-rate-limiter"],
            prerequisites: ["L3-M1", "L3-M2"],
            labIds: [],
            requiresImplementation: false,
            estimatedMinutes: 1200
          }
        ]
      },
      {
        id: "L3-M4",
        level: 3,
        title: "Architecture Governance and Communication",
        outcome: "Write ADRs, run a review, brief stakeholders and describe evolution/migration.",
        topics: [
          {
            id: "L3-M4",
            level: 3,
            title: "Architecture Governance and Communication",
            summary: "ADRs, review/critique, C4/sequence diagrams, risk registers, stakeholder communication, evolution.",
            topicSlugs: ["architecture-review"],
            prerequisites: ["L3-M3"],
            labIds: [],
            requiresImplementation: false,
            estimatedMinutes: 300
          }
        ]
      }
    ],
    gate: "4 complete HLDs, 4 capacity sheets, 6+ ADRs, 1 review presentation, 1 executive summary; reviewer understands constraints and rationale from artifacts alone."
  },
  {
    number: 4,
    title: "AWS Solution Architecture and Hands-on Implementation",
    outcome: "Build, secure, observe and explain a production-style workload on AWS with repeatable infrastructure and clean teardown.",
    modules: [
      {
        id: "L4-M1",
        level: 4,
        title: "AWS Global Infrastructure and IAM",
        outcome: "Design least-privilege roles/policies, prove allowed/denied actions and read CloudTrail.",
        topics: [
          {
            id: "L4-M1",
            level: 4,
            title: "AWS Global Infrastructure and IAM",
            summary: "Accounts/regions/AZs, IAM users/groups/roles/policies/trust, STS, resource vs identity policies, Well-Architected.",
            topicSlugs: ["iam", "kms", "cloudtrail"],
            prerequisites: ["L1-M6", "L2-M5"],
            labIds: ["AWS-01"],
            requiresImplementation: true,
            estimatedMinutes: 420
          }
        ]
      },
      {
        id: "L4-M2",
        level: 4,
        title: "VPC and Networking",
        outcome: "Build a two-AZ public/private network and validate routes, SGs/NACLs, endpoints and flow logs.",
        topics: [
          {
            id: "L4-M2",
            level: 4,
            title: "VPC and Networking",
            summary: "VPC CIDR, subnets across AZs, route tables, IGW/NAT/endpoints, SG vs NACL, flow logs, ALBs.",
            topicSlugs: ["vpc"],
            prerequisites: ["L1-M2", "L4-M1"],
            labIds: ["AWS-02"],
            requiresImplementation: true,
            estimatedMinutes: 480
          }
        ]
      },
      {
        id: "L4-M3",
        level: 4,
        title: "Compute and Object Storage",
        outcome: "Compare EC2/ECS/Lambda, deploy behind an ALB, secure S3 and integrate API Gateway.",
        topics: [
          {
            id: "L4-M3",
            level: 4,
            title: "Compute and Object Storage",
            summary: "EC2/ASG/ALB, S3 versioning/lifecycle/policies, Lambda model/concurrency/timeouts, API Gateway integration.",
            topicSlugs: ["ec2", "s3", "lambda", "api-gateway", "ecs-eks"],
            prerequisites: ["L4-M2"],
            labIds: ["AWS-03", "AWS-04", "AWS-05"],
            requiresImplementation: true,
            estimatedMinutes: 600
          }
        ]
      },
      {
        id: "L4-M4",
        level: 4,
        title: "Databases and Caching",
        outcome: "Design from access patterns; apply Multi-AZ/replicas/TTL and cache hit/miss/invalidation.",
        topics: [
          {
            id: "L4-M4",
            level: 4,
            title: "Databases and Caching",
            summary: "RDS/Aurora Multi-AZ/replicas/backups, DynamoDB keys/indexes/capacity/TTL, ElastiCache use cases, encryption/isolation.",
            topicSlugs: ["rds", "dynamodb", "redis-cache-patterns", "redis-ttl", "redis-rate-limiting"],
            prerequisites: ["L4-M3", "L2-M4"],
            labIds: ["AWS-06", "AWS-07"],
            requiresImplementation: true,
            estimatedMinutes: 600
          }
        ]
      },
      {
        id: "L4-M5",
        level: 4,
        title: "Messaging and Workflow Orchestration",
        outcome: "Build SQS/SNS/EventBridge/Step Functions flows with retries, DLQ, idempotency and tracing.",
        topics: [
          {
            id: "L4-M5",
            level: 4,
            title: "Messaging and Workflow Orchestration",
            summary: "SQS standard/FIFO, visibility timeout, DLQ/redrive, SNS fan-out/filtering, EventBridge, Step Functions retries/catches.",
            topicSlugs: ["sqs-sns", "step-functions"],
            prerequisites: ["L4-M3", "L2-M2"],
            labIds: ["AWS-08", "AWS-09"],
            requiresImplementation: true,
            estimatedMinutes: 600
          }
        ]
      },
      {
        id: "L4-M6",
        level: 4,
        title: "Security, Observability and Operations",
        outcome: "Manage secrets/keys, dashboards/alarms, audit trails and a controlled failure/recovery runbook.",
        topics: [
          {
            id: "L4-M6",
            level: 4,
            title: "Security, Observability and Operations",
            summary: "KMS, Secrets Manager/Parameter Store, CloudWatch metrics/logs/alarms/dashboards, CloudTrail/Config, WAF/Shield/TLS, backup/patching/incident response.",
            topicSlugs: ["kms", "cloudtrail", "backup-dr", "observability-slo-tracing", "security-threat-modeling"],
            prerequisites: ["L4-M1", "L4-M2", "L4-M3", "L4-M4", "L4-M5"],
            labIds: ["AWS-10"],
            requiresImplementation: true,
            estimatedMinutes: 600
          }
        ]
      },
      {
        id: "L4-M7",
        level: 4,
        title: "Infrastructure as Code and Delivery",
        outcome: "Rebuild a lab in IaC, add validation/pipeline, and demonstrate safe change and rollback.",
        topics: [
          {
            id: "L4-M7",
            level: 4,
            title: "Infrastructure as Code and Delivery",
            summary: "Terraform or CDK, modules/stacks, state/drift/environments, CI/CD, approvals, rollback, immutable deploys, secrets handling.",
            topicSlugs: ["ci-cd-blue-green-canary", "ecs-eks"],
            prerequisites: ["L4-M3", "L4-M4", "L4-M5", "L4-M6"],
            labIds: ["AWS-11"],
            requiresImplementation: true,
            estimatedMinutes: 600
          }
        ]
      },
      {
        id: "L4-CAP",
        level: 4,
        title: "Level 4 Capstone — Production-style AWS Workload",
        outcome: "Deploy, test, explain, operate and destroy a URL shortener or notification service.",
        topics: [
          {
            id: "L4-CAP",
            level: 4,
            title: "Level 4 Capstone",
            summary: "End-to-end AWS workload: HTTPS entry, private components, IAM/secret management, managed data/async processing, observability, IaC, backup/recovery, cost, diagrams/ADRs.",
            topicSlugs: ["hld-url-shortener", "hld-notification-system"],
            prerequisites: ["L4-M1", "L4-M2", "L4-M3", "L4-M4", "L4-M5", "L4-M6", "L4-M7"],
            labIds: ["AWS-11"],
            requiresImplementation: true,
            estimatedMinutes: 900
          }
        ]
      }
    ],
    gate: "Working deployment + repeatable IaC; network/IAM diagrams; one controlled failure/recovery test; observability evidence; cost + teardown evidence; 10-minute walkthrough."
  },
  {
    number: 5,
    title: "Advanced and Enterprise Architecture",
    outcome: "Make and defend architecture decisions across organisations, regions, legacy estates, security boundaries, resilience and cost.",
    modules: [
      {
        id: "L5-M1",
        level: 5,
        title: "High Availability and Disaster Recovery",
        outcome: "Choose multi-AZ/multi-region and active-active/passive patterns with RTO/RPO and a tested recovery plan.",
        topics: [
          {
            id: "L5-M1",
            level: 5,
            title: "High Availability and Disaster Recovery",
            summary: "Multi-AZ vs multi-region, active-active/passive/pilot-light, RTO/RPO/tiers, replication/failover/split-brain, backup/restore/game days.",
            topicSlugs: ["backup-dr"],
            prerequisites: ["L4-M4", "L4-M6"],
            labIds: ["AWS-12"],
            requiresImplementation: false,
            estimatedMinutes: 420
          }
        ]
      },
      {
        id: "L5-M2",
        level: 5,
        title: "Enterprise AWS Organisation and Governance",
        outcome: "Design a multi-account landing zone, SCPs/guardrails, central logging and account vending.",
        topics: [
          {
            id: "L5-M2",
            level: 5,
            title: "Enterprise AWS Organisation and Governance",
            summary: "Organizations/OUs, Control Tower concepts, SCPs, centralised logging, federation, delegated admin, network segmentation, policy-as-code.",
            topicSlugs: [],
            prerequisites: ["L5-M1", "L4-M6"],
            labIds: [],
            requiresImplementation: false,
            estimatedMinutes: 420
          }
        ]
      },
      {
        id: "L5-M3",
        level: 5,
        title: "Security Architecture",
        outcome: "Threat-model, build a control matrix and define zero-trust, key, data-classification and supply-chain controls.",
        topics: [
          {
            id: "L5-M3",
            level: 5,
            title: "Security Architecture",
            summary: "Threat modelling/attack surface, zero-trust/workload identity, key management/rotation, data classification/residency/retention, detection/response, secure SDLC/supply chain.",
            topicSlugs: ["security-threat-modeling", "oauth-oidc-jwt", "ssrf-secrets-injection"],
            prerequisites: ["L5-M1", "L2-M5"],
            labIds: [],
            requiresImplementation: false,
            estimatedMinutes: 420
          }
        ]
      },
      {
        id: "L5-M4",
        level: 5,
        title: "Migration and Modernisation",
        outcome: "Apply the 7 Rs, strangler pattern, migration waves, cutover/rollback and legacy integration.",
        topics: [
          {
            id: "L5-M4",
            level: 5,
            title: "Migration and Modernisation",
            summary: "Discovery/portfolio assessment, 7 Rs, rehost/replatform/refactor/retire, strangler, data migration, coexistence, cutover/rollback/waves.",
            topicSlugs: ["build-buy-cost-reliability-tradeoffs"],
            prerequisites: ["L5-M1", "L5-M3"],
            labIds: [],
            requiresImplementation: false,
            estimatedMinutes: 420
          }
        ]
      },
      {
        id: "L5-M5",
        level: 5,
        title: "Cost and Performance Architecture",
        outcome: "Build a three-tier cost model, identify sensitivities and propose quantified optimisations.",
        topics: [
          {
            id: "L5-M5",
            level: 5,
            title: "Cost and Performance Architecture",
            summary: "Cost allocation/tagging/budgets/anomaly detection, drivers, rightsizing/autoscaling/commitments, performance testing, unit economics.",
            topicSlugs: ["cost-optimization", "build-buy-cost-reliability-tradeoffs", "load-testing-capacity"],
            prerequisites: ["L5-M1", "L4-M7"],
            labIds: [],
            requiresImplementation: false,
            estimatedMinutes: 420
          }
        ]
      },
      {
        id: "L5-M6",
        level: 5,
        title: "Architecture Leadership and Executive Communication",
        outcome: "Present options, risks, cost and phased delivery; align stakeholders and manage debt/deprecation.",
        topics: [
          {
            id: "L5-M6",
            level: 5,
            title: "Architecture Leadership and Executive Communication",
            summary: "Principles/standards, decision records/governance, stakeholder alignment, risk communication, roadmaps/deprecation/debt.",
            topicSlugs: ["architecture-review", "promotion-packet-star-stories"],
            prerequisites: ["L5-M2", "L5-M3", "L5-M4", "L5-M5"],
            labIds: [],
            requiresImplementation: false,
            estimatedMinutes: 420
          }
        ]
      },
      {
        id: "L5-FINAL",
        level: 5,
        title: "Final Capstone — Enterprise Architecture Package",
        outcome: "Prepare and defend a complete enterprise architecture package.",
        topics: [
          {
            id: "L5-FINAL",
            level: 5,
            title: "Final Capstone",
            summary: "Goals/NFRs, current/target, multi-account/network, service/data, security/governance, DR/RTO-RPO, migration/rollback, observability, cost, ADRs/risk register, executive summary + 15-minute presentation.",
            topicSlugs: [],
            prerequisites: ["L5-M1", "L5-M2", "L5-M3", "L5-M4", "L5-M5", "L5-M6"],
            labIds: ["AWS-12"],
            requiresImplementation: false,
            estimatedMinutes: 900
          }
        ]
      }
    ],
    gate: "Enterprise package: goals/NFRs, current/target, multi-account/network, service/data, security/governance, DR with RTO/RPO, migration/rollback, observability, cost model, ADRs/risk register, exec summary + 15-minute defence."
  }
];

export const labs: LabEntry[] = [
  { id: "AWS-01", title: "IAM role and least-privilege policy", level: 4, topicId: "L4-M1", costNote: "Near zero; avoid long-lived keys.", cleanupRequired: true },
  { id: "AWS-02", title: "VPC, subnets and routing", level: 4, topicId: "L4-M2", existingLabId: "lab-aws-vpc-two-az-foundation", costNote: "NAT gateways/public IPv4 can cost.", cleanupRequired: true },
  { id: "AWS-03", title: "EC2 and load balancing", level: 4, topicId: "L4-M3", existingLabId: "lab-aws-ecs-service-blue-green", costNote: "EC2/ALB/EBS/IPv4 costs.", cleanupRequired: true },
  { id: "AWS-04", title: "S3 security and lifecycle", level: 4, topicId: "L4-M3", costNote: "Storage/requests; lifecycle deletion is irreversible.", cleanupRequired: true },
  { id: "AWS-05", title: "Lambda + API Gateway", level: 4, topicId: "L4-M3", costNote: "Invocations/logs/requests; free tier is time-limited.", cleanupRequired: true },
  { id: "AWS-06", title: "DynamoDB access patterns", level: 4, topicId: "L4-M4", costNote: "On-demand usage; delete the table to stop storage charges.", cleanupRequired: true },
  { id: "AWS-07", title: "RDS private database (optional)", level: 4, topicId: "L4-M4", costNote: "Instance/storage/backups; delete promptly.", cleanupRequired: true },
  { id: "AWS-08", title: "SQS, DLQ and retries", level: 2, topicId: "L2-M2", costNote: "Requests/data transfer; small for tests.", cleanupRequired: true },
  { id: "AWS-09", title: "SNS/EventBridge/Step Functions", level: 4, topicId: "L4-M5", existingLabId: "lab-aws-step-functions", costNote: "Requests/state transitions; small for tests.", cleanupRequired: true },
  { id: "AWS-10", title: "CloudWatch/CloudTrail/KMS/Secrets", level: 4, topicId: "L4-M6", existingLabId: "lab-aws-backup-dr", costNote: "Logs/trails/keys/secrets may cost; set retention.", cleanupRequired: true },
  { id: "AWS-11", title: "IaC deployment", level: 4, topicId: "L4-M7", existingLabId: "lab-aws-cicd-blue-green-canary", costNote: "Depends on the recreated lab; destroy promptly.", cleanupRequired: true },
  { id: "AWS-12", title: "HA/DR tabletop and optional lab", level: 5, topicId: "L5-M1", existingLabId: "lab-aws-backup-dr", costNote: "Tabletop ~zero; multi-region resources can be expensive.", cleanupRequired: true }
];

export const starterPlan: PlanDay[] = [
  {
    day: "Day 1 — Monday (60 min)",
    focus: "L1-M1: requirements vs design decisions",
    minutes: 60,
    resource: "AWS Well-Architected Framework welcome + C4 model",
    task: "Choose a URL shortener; write 5 functional requirements and 5 measurable NFRs.",
    output: "url-shortener-requirements.md",
    criteria: "Every FR is testable; every NFR has a metric and condition; one requirement is clearly not a design decision."
  },
  {
    day: "Day 2 — Tuesday (60 min)",
    focus: "L1-M1: components, boundaries, views",
    minutes: 60,
    resource: "C4 model (c4model.com) — context and container diagrams",
    task: "Draw context and container diagrams with responsibilities, interfaces and a trust boundary.",
    output: "url-shortener-context.{png,drawio} + url-shortener-container.{png,drawio}",
    criteria: "6+ components with responsibilities; trust boundary labelled; state location identified."
  },
  {
    day: "Day 3 — Wednesday (60 min)",
    focus: "L1-M1: request lifecycle + failure points",
    minutes: 60,
    resource: "MDN HTTP overview",
    task: "Trace create and redirect requests; list 5 failure points with mitigations and signals.",
    output: "open-questions.md",
    criteria: "Both traces include status codes and an unsafe-retry point; each failure has a mitigation and signal."
  },
  {
    day: "Day 4 — Thursday (60 min)",
    focus: "L1-M2: DNS, TCP/TLS, HTTP in practice",
    minutes: 60,
    resource: "MDN HTTP overview + Cloudflare Learning (browser)",
    task: "Use dig/nslookup and curl -v; identify DNS answer, TLS handshake and HTTP headers.",
    output: "network-flow-diagram.md + short DNS→TCP/TLS→HTTP explanation",
    criteria: "You can explain the full path and why TLS is not HTTP; note connection reuse."
  },
  {
    day: "Day 5 — Friday (60 min)",
    focus: "L1-M2: CIDR, subnets, private egress",
    minutes: 60,
    resource: "AWS VPC user guide (networking sections)",
    task: "Complete a CIDR worksheet (incl. /24 → four /26s) and explain private egress.",
    output: "cidr-worksheet.md",
    criteria: "Calculations correct; SG vs NACL distinguished without notes; private egress explained."
  },
  {
    day: "Day 6 — Saturday (4 h)",
    focus: "Consolidate L1-M1/M2 + first spoken walkthrough",
    minutes: 240,
    resource: "Your artifacts + L1 gate questions",
    task: "Fill gaps, write open questions, record a 5–7 minute explanation, answer 3 gate questions in writing.",
    output: "Updated open-questions.md + recording/transcript + 3 written answers",
    criteria: "5-minute explanation without notes; 3+ open questions with rationale; one answer revised after 48 hours."
  },
  {
    day: "Day 7 — Sunday (4 h)",
    focus: "L1-M3 start: containerise and observe",
    minutes: 240,
    resource: "Docker Get Started",
    task: "Run a Node API, containerise it, pass config via env, hit /health, inspect logs, restart and explain lost state.",
    output: "Dockerfile + run instructions + health/log output + image-vs-runtime note",
    criteria: "Container runs from clean checkout; /health returns 200; state loss explained; rollback idea named."
  }
];

export function getTopic(topicId: string): TrackTopic | undefined {
  for (const level of solutionArchitectTrack) {
    for (const mod of level.modules) {
      const found = mod.topics.find((topic) => topic.id === topicId);
      if (found) return found;
    }
  }
  return undefined;
}

export function isTopicComplete(topic: TrackTopic, progress: ProgressMap): boolean {
  const entry = progress[topic.id];
  if (!entry) return false;

  const atLeastTwo = (value: number | undefined) => typeof value === "number" && value >= 2;
  if (!atLeastTwo(entry.knowledge) || !atLeastTwo(entry.practice) || !atLeastTwo(entry.interview)) return false;
  if (topic.requiresImplementation && !atLeastTwo(entry.implementation)) return false;

  return true;
}

export function getBlockedBy(topic: TrackTopic, progress: ProgressMap): string[] {
  return topic.prerequisites.filter((prerequisiteId) => {
    const prerequisite = getTopic(prerequisiteId);
    return prerequisite ? !isTopicComplete(prerequisite, progress) : false;
  });
}

export function getNextAction(progress: ProgressMap): { level: number; moduleId: string; topic: TrackTopic; reason: string } | null {
  for (const level of solutionArchitectTrack) {
      for (const mod of level.modules) {
            for (const topic of mod.topics) {
              const blockedBy = getBlockedBy(topic, progress);
              if (blockedBy.length > 0) {
                return {
                  level: level.number,
                  moduleId: mod.id,
                  topic,
                  reason: `Blocked by incomplete prerequisite: ${blockedBy.join(", ")}`
                };
              }
              if (!isTopicComplete(topic, progress)) {
                return { level: level.number, moduleId: mod.id, topic, reason: "Next incomplete topic with prerequisites met." };
              }
            }
          }
  }
  return null;
}

export function getLevelProgress(level: TrackLevel, progress: ProgressMap): { complete: number; total: number } {
  const topics = level.modules.flatMap((module) => module.topics);
  return {
    complete: topics.filter((topic) => isTopicComplete(topic, progress)).length,
    total: topics.length
  };
}

export function getTopicsForLevel(levelNumber: number): TrackTopic[] {
  return solutionArchitectTrack
    .filter((level) => level.number === levelNumber)
    .flatMap((level) => level.modules.flatMap((module) => module.topics));
}

export function getLab(labId: string): LabEntry | undefined {
  return labs.find((lab) => lab.id === labId);
}