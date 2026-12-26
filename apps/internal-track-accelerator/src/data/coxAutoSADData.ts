import { SADArtifact } from '@/types';

/**
 * QUARANTINED & PURGED (2026-11-24)
 * Previous AI-fabricated Cox Automotive baseline (2,500 RPS, 45M listings, 99.95% SLA,
 * P99 < 150ms, RPO=0, RTO<15m, Aurora, ECS Fargate, EventBridge, OpenSearch, ElastiCache)
 * was INVALID and has been permanently removed.
 *
 * Populate strictly from verified Cox wiki + CloudWatch/Grafana dashboards via:
 *   engineering-foundations/00-control/COX_REALITY_CAPTURE_TEMPLATE.md
 */
export const COX_AUTO_SAD_DATA: SADArtifact = {
  title: 'REBUILD FROM WIKI — Cox Automotive Real Architecture Summary (UNVERIFIED TEMPLATE)',
  projectContext: 'Cox Automotive (US) — Digital Retail Platform (Jul 2023 – Present | AWS + Node.js/TS + DynamoDB ONLY)',
  businessScope: 'UNVERIFIED TEMPLATE — Replace strictly with real project scope from Cox internal wiki pages. Do not invent business claims.',
  scaleDrivers: 'UNVERIFIED — Pull actual peak RPS, P50/P95/P99 latency, availability/5xx rate, DynamoDB RCU/WCU, and PITR/DR config strictly from CloudWatch / Grafana dashboards.',
  nfrs: [
    {
      category: 'Throughput & Latency',
      requirement: 'Real Production Traffic & Latency',
      targetMetric: 'UNVERIFIED — CHECK CLOUDWATCH / GRAFANA',
      verificationMethod: 'Capture exact dashboard name, time window, and date in COX_REALITY_CAPTURE_TEMPLATE.md',
      failureMitigation: 'Document actual production throttling / retry / scaling controls observed in real code'
    },
    {
      category: 'Availability & Durability',
      requirement: 'Real Uptime & Backup Posture',
      targetMetric: 'UNVERIFIED — CHECK DASHBOARD & AWS CONFIG',
      verificationMethod: 'Verify actual DynamoDB PITR / backup settings and CloudWatch 5xx SLO dashboards',
      failureMitigation: 'Document actual alerting and rollback runbooks used by the Cox team'
    }
  ],
  c4Topology: {
    description: 'REBUILD FROM WIKI — Real Cox Stack: AWS + Node.js/TypeScript + Amazon DynamoDB ONLY (NO Aurora, NO ECS Fargate, NO EventBridge, NO OpenSearch, NO ElastiCache).',
    flowNarrative: 'Consolidate scattered real Cox wiki diagrams here. Clearly label which boxes you personally authored vs inherited.',
    containers: [
      {
        name: 'Primary Compute (Fill Real AWS Service)',
        technology: 'Node.js / TypeScript on AWS (UNVERIFIED — Fill Real Compute; NOT ECS Fargate)',
        role: 'Fill real service boundaries from Cox wiki.',
        scalingStrategy: 'UNVERIFIED — Fill actual scaling config from IaC/AWS console.'
      },
      {
        name: 'Primary Datastore (Verified)',
        technology: 'Amazon DynamoDB ONLY (NO Aurora / SQL)',
        role: 'Verified production persistence with DynamoDB ConditionExpression optimistic concurrency in real code.',
        scalingStrategy: 'UNVERIFIED — Fill real PK/SK/GSI and capacity mode from AWS console.'
      },
      {
        name: 'Sync / Async Integration Layer (Verified Pattern)',
        technology: 'UNVERIFIED — Fill exact AWS messaging/API services used (NO EventBridge)',
        role: 'Real synchronous and asynchronous integration patterns exist in code; map exact flows from wiki.',
        scalingStrategy: 'UNVERIFIED — Fill real retry, DLQ, and idempotency configuration.'
      }
    ]
  },
  adrs: [
    {
      id: 'REAL-ADR-01',
      title: 'Synchronous vs. Asynchronous Integration Pattern (REBUILD FROM WIKI)',
      status: 'Accepted',
      context: 'UNVERIFIED — Fill real business/technical driver from your actual Cox sync/async implementation.',
      decision: 'Document the real sync/async boundary implemented in Node.js/TypeScript on AWS.',
      consequencesGain: ['Fill verified production benefits observed on Cox'],
      consequencesSacrifice: ['Fill real trade-offs accepted (e.g., eventual consistency, DLQ ops)'],
      rejectionRationale: 'Fill real rejected alternative discussed with the team.'
    },
    {
      id: 'REAL-ADR-02',
      title: 'Optimistic Concurrency Control via DynamoDB ConditionExpression (REBUILD FROM WIKI)',
      status: 'Accepted',
      context: 'UNVERIFIED — Fill the exact real entity and concurrent-write race condition prevented in Cox code.',
      decision: 'Use DynamoDB ConditionExpression to enforce atomic conditional writes without external lock clusters.',
      consequencesGain: ['Verified real code pattern — zero extra lock infrastructure'],
      consequencesSacrifice: ['Fill exact handling of ConditionalCheckFailedException in your Node/TS service'],
      rejectionRationale: 'Fill real alternative considered (e.g., pessimistic locking).'
    }
  ],
  crossExaminations: [
    {
      id: 'Q1',
      interrogator: 'Committee Head (Authorship Verification)',
      focusArea: 'Personal Authored Share (%)',
      question: 'Point to your submitted Cox diagram—which exact boxes and decisions did YOU personally author versus inherit from existing architects?',
      weakAnswer: 'We built the whole system as a team using standard AWS services.',
      strongAnswer: 'State exact personally authored modules/ADRs and approximate authorship share (%) backed by COX_REALITY_CAPTURE_TEMPLATE.md — zero exaggeration, zero unverified metrics.',
      evaluationCriteria: [
        'Clearly separates personal authorship from team/inherited architecture',
        'Zero fabricated metrics or nonexistent AWS services cited',
        'Maps directly to verified real Cox wiki/code artifacts'
      ]
    },
    {
      id: 'Q2',
      interrogator: 'Panel Expert (Persistence & Concurrency)',
      focusArea: 'Real DynamoDB ConditionExpression & Key Design',
      question: 'Walk me through your real DynamoDB PK/SK/GSI design and the exact race condition your ConditionExpression prevents. What happens when ConditionalCheckFailedException fires?',
      weakAnswer: 'DynamoDB handles concurrency automatically and clients retry.',
      strongAnswer: 'Explain the real PK/SK/GSI access patterns, hot-partition risks, exact ConditionExpression predicate from your code, and deterministic 409/retry behavior.',
      evaluationCriteria: [
        'Explains real PK/SK/GSI and hot-partition mitigation',
        'Explains exact ConditionExpression and error-handling flow',
        'Refuses to guess unverified RPS/latency numbers'
      ]
    }
  ]
};
