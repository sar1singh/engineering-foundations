# Level 4 — AWS Solution Architecture and Hands-on Implementation

**Outcome:** build, secure, observe and explain a production-style workload on AWS. This is where architecture reasoning is validated through actual cloud work.

**Indicative effort:** 6–8 weeks.

**Completeness rule:** a module is complete when the lab/deployment is done, evidence is captured, cleanup is verified, and you can explain the design and one failure/recovery test.

---

## Mandatory cost and safety setup (before any lab)

1. Create an AWS Budget with email alerts at a threshold you are comfortable with.
2. Use a dedicated learning account where possible; enable MFA on the root user and do not use root for daily work.
3. Use least-privilege IAM roles/users and temporary credentials.
4. Set a naming convention and tags (`project`, `owner`, `environment`, `expires-on`).
5. Record resources created and delete them at the end of each lab.
6. Never commit access keys, secrets, account IDs or sensitive logs to Git.
7. Verify current pricing and Free Tier eligibility before running resources.

A resource being small or idle does not guarantee it is free. Prices and Free Tier eligibility change.

---

## Module 1 — AWS Global Infrastructure and IAM

**Why it matters:** IAM is the primary control plane for access. Most cloud security findings are over-permissioned roles, long-lived keys or missing audit trails.

**Learning objectives**
- Explain account, region, AZ and edge concepts.
- Distinguish IAM users, groups, roles, policies and trust relationships.
- Compare resource-based and identity-based policies.
- Explain STS and temporary credentials.
- Locate the Well-Architected pillars and apply them to a small design.

**Prerequisites:** Level 1 Module 6; Level 2 Module 5.

**Concepts to understand**
- Account, region, Availability Zone and edge concepts.
- IAM users, groups, roles, policies and trust relationships.
- Resource-based vs identity-based policies.
- STS and temporary credentials.
- Shared responsibility and AWS Well-Architected pillars.

**Recommended resources**
- AWS IAM User Guide: `https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html`
- AWS Well-Architected Framework: `https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html`
- Existing EngineeringOS topics: `iam`, `kms`, `cloudtrail`

**Practical exercise**
- Create an IAM role for a workload with narrowly scoped permissions.
- Test allowed and denied actions.
- Review CloudTrail events for the actions.
- Remove temporary identities and policies after evidence capture.

**Expected output:** IAM trust/policy diagram, sanitised policy JSON, allowed/denied test notes.

**Estimated learning time:** 6–8 hours.

**AWS lab:** AWS-01 IAM role and least-privilege policy (proposed; no enriched lab exists yet).

**Interview questions**
- Role vs user? When is each appropriate?
- What is least privilege, and how do you test it?
- How do trust policies differ from permission policies?

**Completion criteria**
- The role can perform the intended action and is denied a deliberate negative test.
- No long-lived access keys are created or stored.
- CloudTrail evidence shows the relevant events without sensitive data.
- Cleanup is verified and documented.

**Next topic:** Module 2 — VPC and Networking.

---

## Module 2 — VPC and Networking

**Why it matters:** network design determines exposure, egress cost and blast radius. Most “it works locally” failures are routing, SG/NACL or endpoint mistakes.

**Learning objectives**
- Design a VPC with public/private subnets across multiple AZs.
- Configure route tables, internet gateway, NAT gateway and endpoints.
- Compare security groups and network ACLs.
- Explain DNS, VPC endpoints, flow logs and load balancers.

**Prerequisites:** Level 1 Module 2; Level 4 Module 1.

**Concepts to understand**
- VPC CIDR, public/private subnets across multiple AZs.
- Route tables, internet gateway, NAT gateway and endpoints.
- Security groups vs network ACLs.
- DNS, VPC endpoints, flow logs and load balancers.

**Recommended resources**
- AWS VPC User Guide: `https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html`
- Existing EngineeringOS topic: `vpc`
- Existing enriched lab: `lab-aws-vpc-two-az-foundation`

**Practical exercise**
- Build a VPC with two AZs and public/private subnet separation.
- Configure route tables and security groups.
- Place a test workload in a private subnet.
- Validate intended connectivity and denied inbound access.
- Tear down all resources, especially NAT gateways, load balancers and elastic IPs.

**Expected output:** VPC diagram, route table exports/screenshots, connectivity test matrix, cleanup checklist.

**Estimated learning time:** 6–8 hours.

**AWS lab:** `lab-aws-vpc-two-az-foundation` (existing in EngineeringOS enriched content).

**Interview questions**
- Public vs private subnet? How does egress work?
- Security group vs NACL? Give a case for each.
- Why use a VPC endpoint instead of NAT?

**Completion criteria**
- Intended connectivity passes and denied access is proven denied.
- No NAT gateway, load balancer or elastic IP remains active after cleanup.
- You can explain each route table entry in the diagram.

**Next topic:** Module 3 — Compute and Object Storage.

---

## Module 3 — Compute and Object Storage

**Why it matters:** compute choice sets your operational model, scaling behaviour and cost. Storage choice is driven by access patterns, durability and lifecycle needs.

**Learning objectives**
- Compare EC2, Auto Scaling, load balancing and launch templates.
- Design S3 buckets with versioning, lifecycle, encryption and policies.
- Explain Lambda execution model, concurrency, timeouts and permissions.
- Apply API Gateway integration patterns.

**Prerequisites:** Level 4 Module 2.

**Concepts to understand**
- EC2, Auto Scaling, load balancing and launch templates.
- S3 buckets, versioning, lifecycle, encryption and bucket policies.
- Lambda execution model, concurrency, timeouts and permissions.
- API Gateway integration patterns.

**Recommended resources**
- Existing EngineeringOS topics: `ec2`, `s3`, `lambda`, `api-gateway`, `ecs-eks`
- Existing enriched labs: `lab-aws-ecs-service-blue-green`, API Gateway lab

**Practical exercise**
- Deploy a small API on EC2 behind an Application Load Balancer (or a simpler single-instance lab if cost-constrained).
- Store and retrieve an object in S3 with least-privilege access.
- Deploy a Lambda function and invoke it through API Gateway.
- Compare operational responsibility across EC2, containers and Lambda.

**Expected output:** deployment diagram, IaC or configuration, endpoint test results, security rationale, teardown proof.

**Estimated learning time:** 8–10 hours.

**AWS labs:** `lab-aws-ecs-service-blue-green` (existing), API Gateway lab (existing); EC2/S3/Lambda-specific labs proposed for a follow-up.

**Interview questions**
- When would you choose Lambda over ECS/EC2?
- How does an ALB health check affect deployment?
- How do you secure an S3 upload path without public access?

**Completion criteria**
- The endpoint responds correctly through the intended path.
- S3 access is least-privilege and not public.
- You can compare operational responsibility across the three compute models.
- Cleanup is verified.

**Next topic:** Module 4 — Databases and Caching.

---

## Module 4 — Databases and Caching

**Why it matters:** database and cache choices determine consistency, latency and cost. Access patterns come first; managed features come second.

**Learning objectives**
- Explain RDS/Aurora basics, Multi-AZ, read replicas and backups.
- Model DynamoDB partition/sort keys, indexes, capacity modes and TTL.
- Explain ElastiCache/Redis use cases and cache invalidation.
- Apply data encryption, parameter management and network isolation.

**Prerequisites:** Level 4 Module 3; Level 2 Module 4.

**Concepts to understand**
- RDS/Aurora basics, Multi-AZ, read replicas and backups.
- DynamoDB partition/sort keys, indexes, capacity modes and TTL.
- ElastiCache/Redis use cases and cache invalidation.
- Data encryption, parameter management and network isolation.

**Recommended resources**
- Existing EngineeringOS topics: `rds`, `dynamodb`, `redis-cache-patterns`, `redis-ttl`, `redis-rate-limiting`
- Existing enriched lab: `lab-aws-backup-dr` (backup/recovery context)

**Practical exercise**
- Model URL records in DynamoDB using access patterns first.
- Optional cost-controlled RDS lab: create, connect privately, run schema/query tests, delete.
- Add a cache to a read-heavy endpoint and test hit/miss behaviour.

**Expected output:** access-pattern document, schema/index rationale, query/test output, cost and cleanup notes.

**Estimated learning time:** 8–10 hours.

**AWS labs:** DynamoDB lab proposed; RDS optional lab proposed; ElastiCache lab proposed.

**Interview questions**
- How do you design a DynamoDB table for access patterns, not entities?
- Multi-AZ vs read replica — what problem does each solve?
- How do you invalidate a cache safely?

**Completion criteria**
- The key schema is justified by listed access patterns.
- Capacity mode and cost implications are explained.
- Cache hit/miss behaviour is demonstrated with a test or logs.
- Cleanup is verified.

**Next topic:** Module 5 — Messaging and Workflow Orchestration.

---

## Module 5 — Messaging and Workflow Orchestration

**Why it matters:** async workflows decouple producers from consumers and absorb load, but they introduce duplication, ordering and poison-message problems. Orchestration makes state explicit.

**Learning objectives**
- Explain SQS standard/FIFO, visibility timeout, DLQ and redrive.
- Explain SNS fan-out/filtering, EventBridge rules/buses, and Step Functions retries/catches.
- Design idempotent consumers and replay.

**Prerequisites:** Level 4 Module 3; Level 2 Module 2.

**Concepts to understand**
- SQS standard/FIFO, visibility timeout, DLQ and redrive.
- SNS fan-out and filtering.
- EventBridge rules and event buses.
- Step Functions state machines and retries/catches.
- Idempotent consumers and replay.

**Recommended resources**
- Existing EngineeringOS topics: `sqs-sns`, `step-functions`
- Existing enriched lab: `lab-aws-step-functions-*`

**Practical exercise**
- Build an order/notification workflow using API Gateway or Lambda → SQS → Lambda → SNS.
- Force a failure and demonstrate retry/DLQ behaviour.
- Add idempotency and trace/correlation identifiers.

**Expected output:** event-flow diagram, queue configuration, test cases, failure/recovery demonstration.

**Estimated learning time:** 8–10 hours.

**AWS lab:** Step Functions lab (existing).

**Interview questions**
- How do SQS visibility timeout and DLQ work together?
- When would Step Functions be better than raw queues?
- How do you handle a message that fails permanently?

**Completion criteria**
- A forced failure produces a DLQ message and a documented redrive.
- Consumers are idempotent (duplicate delivery test).
- Correlation IDs appear across at least two services.
- Cleanup is verified.

**Next topic:** Module 6 — Security, Observability and Operations.

---

## Module 6 — Security, Observability and Operations

**Why it matters:** production readiness is the ability to detect, diagnose and recover. Secrets, keys, logs, alarms and audit trails are architecture, not afterthoughts.

**Learning objectives**
- Use KMS, Secrets Manager and Parameter Store appropriately.
- Build CloudWatch metrics, logs, alarms and dashboards.
- Explain CloudTrail, Config and audit trails.
- Apply WAF/Shield concepts, TLS and certificate management.
- Design backup, patching, incident response and operational excellence.

**Prerequisites:** Level 4 Modules 1–5.

**Concepts to understand**
- KMS, Secrets Manager, Parameter Store.
- CloudWatch metrics, logs, alarms and dashboards.
- CloudTrail, Config and audit trails.
- WAF, Shield concepts, TLS and certificate management.
- Backup, patching, incident response and operational excellence.

**Recommended resources**
- Existing EngineeringOS topics: `kms`, `cloudtrail`, `backup-dr`, `observability-slo-tracing`, `security-threat-modeling`
- Existing enriched lab: `lab-aws-backup-dr`

**Practical exercise**
- Store a secret outside source code and retrieve it through a role.
- Create a CloudWatch dashboard and alarm.
- Verify CloudTrail audit events.
- Run a controlled failure and document detection and recovery.

**Expected output:** threat model, IAM design, dashboard/alarm screenshots, incident runbook.

**Estimated learning time:** 8–10 hours.

**AWS lab:** `lab-aws-backup-dr` (existing).

**Interview questions**
- How do you store and rotate a secret without redeploying?
- What would you alert on, and what would you not alert on?
- Walk through detection, triage and recovery for a controlled failure.

**Completion criteria**
- The secret is never in the repo or logs.
- An alarm fires for a defined condition and you document the response.
- CloudTrail evidence is captured without sensitive data.
- The runbook includes ownership, commands and escalation.

**Next topic:** Module 7 — Infrastructure as Code and Delivery.

---

## Module 7 — Infrastructure as Code and Delivery

**Why it matters:** repeatable infrastructure is the difference between a demo and an operating system. State, drift and rollback decide whether a change is safe.

**Learning objectives**
- Use Terraform or AWS CDK (choose one as primary).
- Structure reusable modules/stacks, state, drift and environment separation.
- Apply CI/CD, approvals, rollback and immutable deployment.
- Handle configuration and secrets safely.

**Prerequisites:** Level 4 Modules 3–6.

**Concepts to understand**
- Terraform or AWS CDK (choose one as primary).
- Reusable modules/stacks, state, drift and environment separation.
- CI/CD, approvals, rollback and immutable deployment.
- Configuration and secret handling.

**Recommended resources**
- Terraform tutorials: `https://developer.hashicorp.com/terraform/tutorials`
- AWS CDK Workshop: `https://cdkworkshop.com/`
- Existing enriched lab: `lab-aws-cicd-blue-green-canary`

**Practical exercise**
- Rebuild one earlier lab using IaC.
- Add lint/validation and a deployment pipeline.
- Demonstrate safe change and rollback.

**Expected output:** versioned IaC, pipeline output, README and teardown instructions.

**Estimated learning time:** 8–10 hours.

**AWS lab:** `lab-aws-cicd-blue-green-canary` (existing).

**Interview questions**
- How do you handle drift and state locking?
- What makes a deployment rollback safe?
- How do you separate environments without duplicating everything?

**Completion criteria**
- `plan`/validate passes and the stack can be destroyed cleanly.
- A bad change is rolled back or rejected with a recorded reason.
- Secrets are not in IaC; references/secret manager are used.
- Teardown is verified.

---

## Level 4 Capstone — Production-style AWS workload

Build a URL shortener or notification service with:
- Public HTTPS entry point.
- Private application/data components where appropriate.
- IAM least privilege and secret management.
- Managed database or storage selected from access patterns.
- Async processing where appropriate.
- Logs, metrics, alarms and trace/correlation IDs.
- IaC and repeatable deployment.
- Backup/recovery plan and cost estimate.
- Architecture diagrams and ADRs.

You must be able to deploy it, test it, explain it, operate it and destroy it cleanly.

## Level 4 Gate

- Working deployment and repeatable IaC.
- Network and IAM diagrams.
- At least one controlled failure and recovery test.
- Observability evidence.
- Cost estimate and teardown evidence.
- 10-minute architecture walkthrough.