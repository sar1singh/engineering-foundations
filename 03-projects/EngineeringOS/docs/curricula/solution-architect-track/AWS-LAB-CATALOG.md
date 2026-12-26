# AWS Lab Catalogue and Safety Checklist

Use this file as the lab index. Detailed module sequence is in `LEVEL-4-AWS-SOLUTION-ARCHITECTURE.md`.

Every lab must be run only in a sandbox/learning account, with a budget alert and MFA, and must end with verified cleanup. Do not run destructive commands you have not read. Do not use production credentials or production data.

## Lab index

| ID | Lab | Core evidence | Cost caution | Existing EngineeringOS lab? |
|---|---|---|---|---|
| AWS-01 | IAM role and least-privilege policy | Policy + allowed/denied tests | Low; avoid long-lived keys | No (proposed) |
| AWS-02 | VPC, subnets and routing | Network diagram + route validation | NAT gateways and public IPv4 can cost | Yes — `lab-aws-vpc-two-az-foundation` |
| AWS-03 | EC2 and load balancing | Deployed endpoint + health check | EC2, ALB, EBS and IPv4 costs | Partial — `lab-aws-ecs-service-blue-green` |
| AWS-04 | S3 security and lifecycle | Bucket policy + object test | Storage and requests | No (proposed) |
| AWS-05 | Lambda + API Gateway | Working endpoint + logs | Invocations, logs and data transfer | Yes — API Gateway lab |
| AWS-06 | DynamoDB access patterns | Table/index design + queries | On-demand usage can still cost | No (proposed) |
| AWS-07 | RDS private database | Connection + schema/query proof | DB instance/storage cost; delete promptly | No (optional/proposed) |
| AWS-08 | SQS, DLQ and retries | Failure/replay test | Requests and data transfer | No (proposed) |
| AWS-09 | SNS/EventBridge/Step Functions | Event flow + execution history | Requests/state transitions | Yes — Step Functions lab |
| AWS-10 | CloudWatch/CloudTrail/KMS/Secrets | Alarm, audit and secret retrieval | Logs, trails, keys and secrets may cost | Partial — `lab-aws-backup-dr` |
| AWS-11 | IaC deployment | Reproducible stack + destroy | Depends on provisioned resources | Yes — `ci-cd-blue-green-canary` / ECS lab |
| AWS-12 | HA/DR tabletop and optional lab | RTO/RPO and failover plan | Multi-region resources can be expensive | Partial — `lab-aws-backup-dr` |

## Standard lab folder

For every lab, create a folder with:

- `README.md` — objective, prerequisites, estimated time and exact steps.
- `architecture.md` — diagram and rationale.
- `validation.md` — expected and actual outcomes.
- `cleanup.md` — exact resources to delete and how to verify deletion.
- `evidence/` — screenshots, command output and sanitised configuration.

## Lab execution template (18 parts)

Each lab below uses this structure. Fill it completely before provisioning; keep the evidence after cleanup.

1. Lab ID and title.
2. Learning objective.
3. Prerequisites.
4. AWS services required.
5. Estimated duration.
6. Cost considerations and free-tier notes.
7. Exact implementation steps (console/CLI).
8. Expected configuration.
9. Testing and verification steps.
10. Screenshots or evidence to capture.
11. Architecture diagram requirement.
12. Common mistakes.
13. Cleanup instructions.
14. Interview questions.
15. Completion checklist.
16. Safety notes.
17. Estimated cost range (order of magnitude, not a quote).
18. Teardown verification.

---

## AWS-01 — IAM role and least-privilege policy

1. **ID/title:** AWS-01 — IAM role and least-privilege policy.
2. **Objective:** create a role that can perform one intended action and is denied a deliberate negative action; prove it with CloudTrail.
3. **Prerequisites:** sandbox account; MFA on root; budget alert; AWS CLI configured with temporary credentials or console access.
4. **Services:** IAM, CloudTrail (optional: the target service, e.g. S3, for a real action).
5. **Duration:** 45–60 minutes.
6. **Cost:** effectively no charge for IAM/CloudTrail management events within free allowances; the target action may incur tiny resource costs. Avoid creating long-lived access keys.
7. **Steps:**
   - Create a customer-managed policy with exactly one allowed action (e.g. `s3:ListBucket` on one bucket) and no wildcard.
   - Create a role with a trust policy for your identity/account, not `*`.
   - Attach the policy, assume/use the role, and run the allowed command.
   - Run a denied command (e.g. `s3:DeleteBucket` or `s3:PutObject` outside the policy) and record the access-denied error.
   - Open CloudTrail and filter for the two events; capture event names and outcomes.
8. **Expected configuration:** one role, one policy with one resource/action, trust scoped to a specific principal.
9. **Verification:** allowed command succeeds; denied command returns `AccessDenied`; CloudTrail shows both events.
10. **Evidence:** policy JSON (sanitised), command output, CloudTrail event IDs/timestamps, screenshot of the denied error.
11. **Diagram:** identity → trust policy → role → permissions → resource; include the denied path.
12. **Common mistakes:** `*` resource/action, trusting the whole account, using root, leaving the role assumption session open, deleting the policy before evidence capture.
13. **Cleanup:** delete the role, policy, and any test bucket/objects; confirm no access keys exist; note CloudTrail retention.
14. **Interview questions:** Role vs user? What is least privilege? How do trust policies work?
15. **Checklist:** budget/MFA set; one action allowed; one denied; CloudTrail evidence; cleanup verified; no secrets committed.
16. **Safety:** never create access keys for this lab; never use `AdministratorAccess`; do not modify IAM for other workloads.
17. **Cost range:** near zero (IAM/CloudTrail management events; target action minimal).
18. **Teardown verification:** IAM console/CLI shows no such role/policy; no access keys; CloudTrail still auditable per retention.

## AWS-02 — VPC, subnets and routing

1. **ID/title:** AWS-02 — VPC, subnets and routing.
2. **Objective:** build a two-AZ public/private network, validate routes and SG/NACL behaviour, and prove private egress.
3. **Prerequisites:** AWS-01 complete or equivalent IAM access; a VPC lab in the sandbox; budget alert.
4. **Services:** VPC, subnets, route tables, internet gateway, NAT gateway (optional), security groups, network ACLs, VPC Flow Logs, EC2/S3 for a test endpoint.
5. **Duration:** 2–3 hours.
6. **Cost:** NAT gateways and public IPv4 addresses are the main recurring costs; flow logs can add storage/charge depending on scope. Use a small/test instance and delete promptly.
7. **Steps:**
   - Plan CIDRs (e.g. `10.20.0.0/16`, two public /24s, two private /24s across two AZs).
   - Create VPC, subnets, internet gateway, route tables and associations.
   - Create SGs/NACLs: ALB/public ingress, private app egress, DB deny-all except app SG.
   - Add NAT egress only if private instances need internet; otherwise use VPC endpoints where applicable.
   - Enable Flow Logs on the VPC or selected ENIs (record retention).
   - Deploy a tiny test workload in a private subnet; test egress and denied inbound.
8. **Expected configuration:** route table with IGW for public, NAT/endpoint for private egress; SG references by ID; NACL stateless rules explicit.
9. **Verification:** public endpoint reachable from internet; private instance cannot accept unsolicited inbound; private egress works or is explicitly denied with a documented reason; route tables match the diagram.
10. **Evidence:** diagram, route table exports/screenshots, connectivity test matrix, Flow Log query result, cleanup checklist.
11. **Diagram:** VPC boundary, AZs, subnets, IGW/NAT/endpoints, SG/NACL annotations, data paths.
12. **Common mistakes:** DB in a public subnet, one-AZ design, missing route, SG referencing CIDR instead of SG, NAT per AZ unnecessarily, forgetting NACL ephemeral ports.
13. **Cleanup:** delete test workload, SGs/NACLs, endpoints, NAT gateway (release EIP if created), IGW, subnets, route tables, VPC; confirm no NAT/EIP billing; delete log groups if created.
14. **Interview questions:** Public vs private subnet? SG vs NACL? Why use VPC endpoints?
15. **Checklist:** budget set; CIDR plan recorded; connectivity matrix complete; denied access proven; all billable resources deleted; no EIP/NAT remains.
16. **Safety:** never attach production CIDRs; do not open 0.0.0.0/0 on database ports; clean up NAT/EIPs.
17. **Cost range:** low–medium depending on NAT hours, public IPv4, egress and flow-log volume.
18. **Teardown verification:** `aws ec2 describe-vpcs` shows no test VPC (or it is deleted); no NAT gateways/EIPs; no leftover security groups that would block deletion.

**Existing EngineeringOS lab:** `lab-aws-vpc-two-az-foundation` in `src/data/content/enriched-aws-content.ts` (steps, IaC sketch, validation, cleanup, safety notes). Use it as the implementation reference and add this catalog’s cost/cleanup/evidence detail.

## AWS-03 — EC2 and load balancing

1. **ID/title:** AWS-03 — EC2 and load balancing.
2. **Objective:** deploy a small service behind an ALB with health checks and compare operational responsibility with containers/Lambda.
3. **Prerequisites:** AWS-02 VPC (or a default-sandbox VPC with care); IAM permissions; budget alert; key pair or SSM access preferred.
4. **Services:** EC2, EBS, AMI/launch template, Auto Scaling (optional), ALB, target group, security groups, CloudWatch.
5. **Duration:** 2–3 hours.
6. **Cost:** EC2 instance, EBS volume, ALB hourly + LCU, public IPv4, data transfer. Use the smallest feasible instance and a single-AZ/simple target group if cost-constrained; delete immediately.
7. **Steps:**
   - Create/choose a security group for the ALB (80/443 from intended sources) and one for the instance (app port from ALB SG only).
   - Launch a minimal instance with a simple HTTP server or deploy the existing app; install only what is needed.
   - Create a target group with a health check path; register the instance; create the ALB and listener.
   - Test the endpoint through the ALB; test the health check; observe a target-unhealthy state if safe.
   - Record architecture and operational responsibility notes.
8. **Expected configuration:** ALB → target group → instance; SG chain; health check path; instance in a private/public subnet per your design (document it).
9. **Verification:** ALB DNS returns the expected response; health checks healthy; direct instance access denied where intended; logs show requests.
10. **Evidence:** architecture diagram, endpoint output, health-check screenshots/CLI, SG rules, cost note, cleanup checklist.
11. **Diagram:** client → DNS → ALB → targets → subnet/SG boundaries; include health-check path.
12. **Common mistakes:** SG open to the world on the app port; health check path wrong; instance in wrong subnet; no cleanup of ALB/EIP; assuming “stopped” EC2 costs nothing (EBS/IPv4 may).
13. **Cleanup:** delete ALB/target group, terminate instance, delete EBS volume/snapshot if created, release EIP, delete SGs; confirm no ALB/instance remains.
14. **Interview questions:** When choose EC2 over Lambda? How do ASGs improve resilience? SG vs NACL?
15. **Checklist:** endpoint works; health check healthy; denied path proven; cost estimate recorded; all compute/network resources deleted.
16. **Safety:** do not expose admin ports; use SSM/SSH with care; never leave a public instance running overnight.
17. **Cost range:** low–medium while running (instance + ALB + EBS + IPv4); stops/accrues differently when stopped.
18. **Teardown verification:** no running instances, no ALB/target group, no EBS volumes, no EIPs; SGs remain only if reusable and documented.

## AWS-04 — S3 security and lifecycle

1. **ID/title:** AWS-04 — S3 security and lifecycle.
2. **Objective:** create a private bucket with encryption/versioning/lifecycle, test least-privilege access, and observe lifecycle transitions/deletion (use a short expiration or a test prefix).
3. **Prerequisites:** IAM permissions for S3; budget alert; no public access.
4. **Services:** S3, IAM, optional CloudWatch request metrics, optional lifecycle.
5. **Duration:** 45–90 minutes.
6. **Cost:** storage, requests, lifecycle transitions/deletion requests are small for a test object; lifecycle expiration can delete objects (intended). Use a test bucket and prefix.
7. **Steps:**
   - Create a bucket with Block Public Access on, default encryption (SSE-S3 or KMS if using a key), and versioning optional.
   - Add a bucket policy allowing only a specific principal/action on a specific prefix; explicitly deny public access where relevant.
   - Upload a test object; list/get with an allowed identity; attempt a denied action.
   - Add a lifecycle rule (e.g. expire objects after 1 day in a test prefix, or transition to a cheaper class) and note that it runs asynchronously.
   - Test presigned URL access if relevant (short expiry).
8. **Expected configuration:** private bucket, encryption on, policy scoped to principal/action/prefix, lifecycle rule with expiry/transition.
9. **Verification:** allowed get/list succeeds; denied action fails; public access blocked; lifecycle rule present (and object deleted/expired only if the test allows waiting).
10. **Evidence:** bucket policy JSON, CLI output, AccessDenied screenshot, lifecycle configuration, cleanup checklist.
11. **Diagram:** principal → policy → bucket/prefix → object; encryption/lifecycle annotations.
12. **Common mistakes:** public bucket policy, missing Block Public Access, lifecycle that deletes needed data, testing with real data, forgetting to empty/delete the bucket.
13. **Cleanup:** delete test objects, empty and delete the bucket, delete lifecycle policy if separate, remove test IAM permissions; confirm bucket gone.
14. **Interview questions:** S3 vs EBS vs EFS? How secure private uploads? How reduce S3 storage cost?
15. **Checklist:** public access blocked; least-privilege policy tested; lifecycle defined; no real data; bucket deleted.
16. **Safety:** never make a bucket public; never use production buckets/data; lifecycle deletions are irreversible.
17. **Cost range:** very low for a few test objects/requests; lifecycle requests minimal.
18. **Teardown verification:** bucket no longer exists; no leftover versions if versioning was enabled (delete versions too); no test policy remains.

## AWS-05 — Lambda + API Gateway

1. **ID/title:** AWS-05 — Lambda + API Gateway.
2. **Objective:** deploy a serverless HTTP endpoint with least-privilege execution, logs and a failure path; compare with ECS/EC2.
3. **Prerequisites:** IAM permissions; budget alert; existing API Gateway/Lambda enriched lab content if available.
4. **Services:** Lambda, API Gateway (HTTP API or REST), CloudWatch Logs, IAM role, optional SQS/DynamoDB.
5. **Duration:** 1–2 hours.
6. **Cost:** invocations, duration, API Gateway requests, logs; free-tier limits apply but are time/usage-specific. Use a tiny function and delete/test resources.
7. **Steps:**
   - Create a Lambda with a minimal handler (e.g. echo/health) and a role scoped to the needed actions.
   - Create an API Gateway HTTP API with a route/integration; deploy to a stage.
   - Test GET/POST responses; test a controlled error (e.g. throw) and inspect logs/metrics.
   - Add a timeout/concurrency note; test idempotency if the endpoint writes.
8. **Expected configuration:** route → integration → Lambda; execution role least privilege; log retention set; stage deployed.
9. **Verification:** endpoint returns expected status/body; logs contain the request/correlation id; error path returns a controlled response and appears in logs/metrics.
10. **Evidence:** endpoint output, logs (sanitised), IAM policy, architecture diagram, cleanup checklist.
11. **Diagram:** client → API Gateway → Lambda → (optional downstream) → logs; include failure path.
12. **Common mistakes:** overly broad Lambda role, no log retention, unhandled errors returning 500 without logging, forgetting to delete the API/Lambda, assuming no cold-start cost.
13. **Cleanup:** delete API Gateway/route/stage, Lambda function, role, log group (or set retention), any downstream resources; confirm no function remains.
14. **Interview questions:** When avoid Lambda? How handle retries/failures? What causes cold starts?
15. **Checklist:** endpoint works; logs/error path verified; least-privilege role; no secrets in code; resources deleted.
16. **Safety:** do not use unbounded concurrency or wide permissions; do not put secrets in the function code; clean up before leaving.
17. **Cost range:** very low for light testing; can grow with invocations/logs.
18. **Teardown verification:** no API/route, no Lambda, no role, no log group (or documented retention); no hidden integrations.

## AWS-06 — DynamoDB access patterns

1. **ID/title:** AWS-06 — DynamoDB access patterns.
2. **Objective:** design a table from access patterns, implement keys/indexes/TTL, and query efficiently with cost awareness.
3. **Prerequisites:** IAM permissions; budget alert; no production data.
4. **Services:** DynamoDB, IAM, optional Lambda, CloudWatch metrics.
5. **Duration:** 1–2 hours.
6. **Cost:** on-demand requests/read/write units and storage; free-tier allowances are time/usage-specific. Keep item sizes and query counts small; delete the table when done (deletion stops storage charges).
7. **Steps:**
   - List 3–5 access patterns (e.g. get by id, list by user/time, lookup by status).
   - Create a table with partition/sort keys and a GSI only where needed; choose on-demand or provisioned with a rationale.
   - Put a few test items; run the access patterns with `get-item`, `query`, `scan` only when unavoidable; measure latency/charges if available.
   - Add TTL if applicable; test a conditional write/duplicate prevention if relevant.
8. **Expected configuration:** key schema, GSI (if any), capacity mode, TTL, item attributes aligned to patterns.
9. **Verification:** each access pattern returns the right result; scan count is minimal; cost/usage metrics are noted; duplicate/invalid writes behave as designed.
10. **Evidence:** access-pattern doc, table/key schema, query output, metrics screenshot, cost/cleanup notes.
11. **Diagram:** access patterns → entity → table/GSI; include hot-key analysis.
12. **Common mistakes:** designing by entity instead of access pattern, over-using scan, unindexed queries, ignoring item size, forgetting TTL/delete.
13. **Cleanup:** delete table (and indexes), remove test IAM permissions; confirm no table remains.
14. **Interview questions:** How do you design a DynamoDB table for access patterns first? How do you handle a hot partition? When is DynamoDB a poor fit?
15. **Checklist:** access patterns documented; key/GSI justified; queries verified; capacity mode rationale; table deleted.
16. **Safety:** do not use production tables/data; avoid scan on large tables; delete promptly.
17. **Cost range:** very low for small test data; grows with requests/storage.
18. **Teardown verification:** table and indexes deleted; no leftover backup/continuous backups if enabled (delete if not needed); no test permissions.

## AWS-07 — RDS private database (optional, cost-controlled)

1. **ID/title:** AWS-07 — RDS private database.
2. **Objective:** create a private RDS instance, connect privately, run schema/query tests, and delete promptly.
3. **Prerequisites:** VPC/subnet design (AWS-02), IAM/SSM/SSH access, budget alert; understand DB storage/instance costs.
4. **Services:** RDS, VPC/subnets/security groups, optional SSM Session Manager, KMS (encryption), CloudWatch logs.
5. **Duration:** 1.5–3 hours plus the database runtime you choose (keep it short).
6. **Cost:** DB instance hourly, storage, backups/snapshots, data transfer, public IPv4 if used. Use the smallest eligible class/engine and delete the instance promptly; note that automated backups/snapshots can continue to cost.
7. **Steps:**
   - Create a DB subnet group across private subnets; a security group allowing the app port only from the app SG.
   - Create the RDS instance with encryption, private access only, backup window short, deletion protection disabled for a sandbox (document it), and automated backups minimal.
   - Connect from a private workload or SSM/SSH bastion; run schema creation and 2–3 queries.
   - Test failover only if the engine/AZ setup supports it in your sandbox (otherwise document the plan).
   - Record the connection test and query output.
8. **Expected configuration:** private subnets, SG chain, encryption, backup settings, endpoint/port.
9. **Verification:** private connection succeeds; public access is not possible/intended; queries return expected results; failover/restore plan documented.
10. **Evidence:** architecture diagram, connection output, query results, security group rules, cost note, cleanup checklist.
11. **Diagram:** app → private subnet → RDS; SG/NACl boundaries; backup/restore path.
12. **Common mistakes:** public accessibility, SG open to world, large instance/storage left running, backups/snapshots forgotten, deletion protection left on (or disabled too casually).
13. **Cleanup:** delete the DB instance (and final snapshot if you chose one), delete subnet group/SGs/endpoints if dedicated, delete test resources; confirm no DB/storage remains; note snapshot deletion.
14. **Interview questions:** Multi-AZ vs read replica? When use RDS over DynamoDB? How handle failover?
15. **Checklist:** private access proven; schema/queries pass; cost estimate recorded; instance/snapshots deleted; no public DB.
16. **Safety:** do not expose RDS publicly; do not use production data; deletion is irreversible (unless a snapshot is retained intentionally).
17. **Cost range:** low–medium while running; can be significant if left running or with large storage/backups.
18. **Teardown verification:** no RDS instance/subnet group (if dedicated); no snapshots unless intentionally retained; no test SG/endpoints.

## AWS-08 — SQS, DLQ and retries

1. **ID/title:** AWS-08 — SQS, DLQ and retries.
2. **Objective:** build a queue/producer-consumer flow with visibility timeout, retries, DLQ, redrive and idempotency; force a failure.
3. **Prerequisites:** IAM permissions; budget alert; optional Lambda consumer.
4. **Services:** SQS, DLQ, Lambda (optional), IAM, CloudWatch metrics.
5. **Duration:** 1–2 hours.
6. **Cost:** SQS requests and data transfer; Lambda invocations if used; low for small tests.
7. **Steps:**
   - Create a queue and a DLQ; set the queue’s redrive policy (max receives, DLQ ARN).
   - Configure visibility timeout relative to consumer processing time; enable long polling if appropriate.
   - Produce messages (including a poison message that always fails); consume with a simple Lambda/worker that processes idempotently.
   - Observe retry → DLQ after max receives; redrive the DLQ after fixing the consumer; verify processing.
   - Add a deduplication/idempotency key test (duplicate message produces one effect).
8. **Expected configuration:** queue attributes (visibility timeout, retention), DLQ redrive policy, consumer idempotency, DLQ alerts optional.
9. **Verification:** normal message processed once; poison message lands in DLQ; redrive processes after fix; duplicate delivery does not double-apply.
10. **Evidence:** queue/queue attributes, message flow, DLQ test output, redrive result, idempotency test, diagram.
11. **Diagram:** producer → queue → consumer → DLQ; retry/replay path; idempotency key.
12. **Common mistakes:** visibility timeout too short/long, no DLQ, infinite retries, no idempotency, redriving without fixing the cause, leaving messages/queues running.
13. **Cleanup:** delete queues/DLQ (and any Lambda/role/log groups), purge test messages if needed; confirm no queue remains.
14. **Interview questions:** How do SQS visibility timeout and DLQ work? How do you handle poison messages? How do you avoid duplicate processing?
15. **Checklist:** retry/DLQ demonstrated; redrive verified; idempotency tested; queues deleted; no infinite loop.
16. **Safety:** do not create unbounded retries/queues; use test messages; clean up to avoid request charges.
17. **Cost range:** very low for small tests; grows with requests/messages.
18. **Teardown verification:** queues and DLQ deleted; no consumer/role/log groups; no leftover messages (queues deleted).

## AWS-09 — SNS/EventBridge/Step Functions

1. **ID/title:** AWS-09 — SNS/EventBridge/Step Functions.
2. **Objective:** design and demonstrate an event-driven flow (fan-out or state machine) with retries/catches and execution history.
3. **Prerequisites:** IAM permissions; budget alert; existing Step Functions enriched lab if available.
4. **Services:** SNS, SQS (subscribers), EventBridge, Step Functions, Lambda (optional), CloudWatch.
5. **Duration:** 1.5–3 hours.
6. **Cost:** requests/state transitions; low for small tests. Step Functions has standard vs express pricing differences; use the smallest appropriate workflow.
7. **Steps:**
   - Choose one flow: SNS fan-out to SQS subscribers, or EventBridge rule → target, or Step Functions state machine.
   - Create topics/queues/rules/state machine with minimal permissions; add a failure path (catch/retry) where relevant.
   - Trigger the flow; verify subscriber/state execution; force a failure and observe retry/catch/DLQ.
   - Document the event contract and idempotency.
8. **Expected configuration:** topic/rule/state machine definition, targets, retry/catch settings, DLQ where applicable.
9. **Verification:** event reaches the intended target(s); failure path behaves as designed; execution history shows attempts/catches; no duplicate side effects.
10. **Evidence:** event-flow diagram, configuration/state definition, test output, execution history, cleanup checklist.
11. **Diagram:** producer → event bus/topic → subscribers/state machine → actions; include failure/replay paths.
12. **Common mistakes:** missing resource policy/permissions, unbounded retries, no DLQ, unclear event schema, leaving state machines/queues running.
13. **Cleanup:** delete state machines/roles/log groups, topics/rules/queues, test events; confirm no resources remain.
14. **Interview questions:** How do SQS visibility timeout and DLQ work? When would Step Functions be better than raw queues? How do you handle a message that fails permanently?
15. **Checklist:** flow verified; failure path demonstrated; event contract documented; resources deleted.
16. **Safety:** use test events/data; avoid production event buses; clean up state machine history if retention costs (note: history retention is usually modest but configurable).
17. **Cost range:** low for small tests; state transitions/requests scale with use.
18. **Teardown verification:** state machine/topics/queues/rules deleted; roles/log groups removed; no event targets pointing to deleted resources.

## AWS-10 — CloudWatch, CloudTrail, KMS and Secrets

1. **ID/title:** AWS-10 — CloudWatch/CloudTrail/KMS/Secrets.
2. **Objective:** store a secret outside source code, retrieve it through a role, create a dashboard/alarm, verify audit events, and document detection/recovery.
3. **Prerequisites:** IAM permissions; budget alert; existing `lab-aws-backup-dr` for backup/recovery context.
4. **Services:** CloudWatch (metrics/logs/alarms/dashboards), CloudTrail, KMS, Secrets Manager/Parameter Store, optional Lambda/EC2.
5. **Duration:** 1.5–3 hours.
6. **Cost:** logs/metrics/dashboards, CloudTrail trails, KMS key/requests, secret storage/requests; small for a test, but logs can grow. Set retention and delete test resources.
7. **Steps:**
   - Store a test secret in Secrets Manager (or a parameter in Parameter Store) — no literal secrets in code.
   - Create an IAM role that can read only that secret; retrieve it from a small Lambda/CLI test and verify the value is not logged.
   - Create a dashboard and an alarm on a real/metric signal (or a test metric); trigger the condition if safe.
   - Verify CloudTrail events for secret/key/console/API actions (redact sensitive data).
   - Run a controlled failure (e.g. make an alarm condition true or stop a test workload) and document detection, response and recovery.
8. **Expected configuration:** secret/parameter with resource policy/role, dashboard widgets, alarm threshold/action, log retention, CloudTrail trail (if not default).
9. **Verification:** secret retrieved via role and not in code/logs; alarm transitions to alarm and notification (if configured); CloudTrail shows relevant events; runbook reflects actual detection/recovery.
10. **Evidence:** secret/parameter config (no value), role policy, dashboard/alarm screenshots, CloudTrail events, incident runbook, cleanup checklist.
11. **Diagram:** workload → role → secret/keys; metrics/alarm/action; audit trail. Mark trust boundaries.
12. **Common mistakes:** secrets in code/env committed to Git, broad KMS/Secrets permissions, no log retention, alarms without actions/owners, leaving trails/keys/secrets that cost, testing a failure in production.
13. **Cleanup:** delete secret/parameter (note deletion window/recovery), delete alarm/dashboard/log group (or set retention), disable/delete custom key if created, delete test role; confirm no secrets remain; CloudTrail retention documented.
14. **Interview questions:** How do you store and rotate a secret without redeploying? How would you design an alarm that is actionable? How would you detect and recover from a controlled failure?
15. **Checklist:** secret not in repo/logs; least-privilege retrieval; alarm tested; audit evidence captured; runbook written; secrets/keys/roles deleted.
16. **Safety:** never commit secrets; never use production credentials; secret deletion has a recovery window — know it before deleting.
17. **Cost range:** low for small test usage; logs/trails/keys/secrets can accumulate if left enabled.
18. **Teardown verification:** secret/parameter deleted (or recovery state understood), key disabled/deleted if created, alarm/dashboard/log group removed, test role deleted; no secrets in repo.

## AWS-11 — IaC deployment

1. **ID/title:** AWS-11 — IaC deployment.
2. **Objective:** rebuild an earlier lab with IaC, validate/plan, deploy, demonstrate a safe change/rollback, and destroy cleanly.
3. **Prerequisites:** AWS-02/03/05/09 experience; local Terraform or CDK; budget alert; existing `ci-cd-blue-green-canary`/ECS lab content.
4. **Services:** Terraform or CDK, the target AWS services from an earlier lab, S3 state bucket (if using remote state), IAM, CI/CD (optional).
5. **Duration:** 2–4 hours.
6. **Cost:** depends on the lab being recreated (EC2/ALB/NAT/RDS etc.). Recreate the smallest useful version; delete immediately. Remote state storage is minimal.
7. **Steps:**
   - Choose one lab (e.g. VPC or ECS service) and write reusable modules/stacks.
   - Add validation/lint (fmt/validate, cdk synth/lint) and a plan; review the plan before apply.
   - Deploy; verify the endpoint/configuration; capture output.
   - Make a safe change (e.g. scaling/health check) and verify; then demonstrate rollback/revert.
   - Run destroy; verify deletion and no lingering billable resources.
8. **Expected configuration:** versioned IaC, state backend/locking (if remote), parameters per environment, destroy instructions, README.
9. **Verification:** plan/apply succeed; resource matches code; change/rollback behaves as expected; destroy removes resources; drift is explainable.
10. **Evidence:** IaC files, plan/apply/destroy output, verification, rollback record, cost note.
11. **Diagram:** before/after or logical stack; include state/CI/CD paths.
12. **Common mistakes:** manual console changes mixed with IaC, no state locking, applying without review, secrets in code/state (state can contain secrets), destroy without checking dependencies.
13. **Cleanup:** `terraform destroy`/CDK destroy; verify resources gone; empty/delete state bucket if it was created for the lab; remove credentials/roles.
14. **Interview questions:** How do you handle drift and state locking? What makes a deployment rollback safe? How do you separate environments?
15. **Checklist:** plan reviewed; deploy/verify; change/rollback demonstrated; destroy verified; no secrets in code/state; cost note recorded.
16. **Safety:** do not run destroy on a shared/production stack; use a sandbox; never commit state files containing secrets.
17. **Cost range:** depends on the recreated lab; often low if it is a small VPC/Lambda, higher if EC2/ALB/RDS/NAT.
18. **Teardown verification:** no resources from the stack; state bucket cleaned if used; no leftover roles/keys.

## AWS-12 — HA/DR tabletop and optional lab

1. **ID/title:** AWS-12 — HA/DR tabletop and optional lab.
2. **Objective:** design and defend a multi-AZ/multi-region recovery strategy with RTO/RPO; optionally test a failover in a sandbox.
3. **Prerequisites:** Level 4 capstone or equivalent; RTO/RPO assumptions; cost awareness; optional production-like sandbox.
4. **Services:** Multi-AZ/multi-region architecture concepts (Route 53, replication, failover), optional AWS services; no expensive deployment required for the tabletop.
5. **Duration:** tabletop 2–3 hours; optional lab 3–4 hours (cost varies widely).
6. **Cost:** tabletop ~zero; optional multi-region lab can be expensive (cross-region data, duplicate resources, data transfer). Prefer tabletop; if provisioning, use the smallest resources and a strict delete plan.
7. **Steps (tabletop):**
   - Define RTO/RPO and recovery tiers per service tier.
   - Draw current/target multi-region topology; identify data replication and DNS/failover.
   - Run a scenario: region failure, data corruption, cascade; decide, act, communicate, recover.
   - Document gaps, follow-ups and a test plan.
8. **Expected configuration:** RTO/RPO table, topology, failover sequence, runbook, test plan.
9. **Verification:** the group can make and defend decisions; every dependency has a recovery path; unresolved risks are registered.
10. **Evidence:** RTO/RPO table, topology diagram, scenario log/decisions, runbook, test plan, gap register.
11. **Diagram:** multi-region topology, replication, DNS/failover, data loss/recovery points.
12. **Common mistakes:** no RTO/RPO, active-active assumed free, replication lag ignored, DNS TTL/failover unrealistic, backup/restore untested, no communication plan.
13. **Cleanup:** if an optional lab was run, delete cross-region resources, replicas, snapshots (if not intended), DNS records; confirm no billable cross-region resources.
14. **Interview questions:** How do you choose RTO/RPO and a DR strategy? How do you migrate a legacy monolith? How do you balance security, delivery speed and governance? (L5 bridge)
15. **Checklist:** RTO/RPO defined; scenario run; decisions recorded; runbook/test plan; optional lab deleted; risk register updated.
16. **Safety:** do not fail over production; use a sandbox or simulation; multi-region resources are expensive; data deletion is irreversible.
17. **Cost range:** tabletop near zero; optional lab medium–high depending on region duplication and data transfer.
18. **Teardown verification:** no cross-region resources/replicas; DNS/route changes reverted; snapshots/deployments cleaned as intended.

## Before starting any lab

- [ ] Budget and billing alerts configured.
- [ ] MFA enabled; root user not used for routine work.
- [ ] Region selected and recorded.
- [ ] Resource tags and naming convention defined.
- [ ] Credentials are temporary and not committed.
- [ ] No production or employer data used.

## After each lab

- [ ] Validate the intended behaviour.
- [ ] Capture evidence without secrets or sensitive account details.
- [ ] Delete billable resources.
- [ ] Check EC2, EBS, NAT gateways, load balancers, Elastic IPs, RDS, snapshots, log retention, S3 and other created resources.
- [ ] Review billing/cost explorer after usage has had time to appear.
- [ ] Record one design lesson and one interview answer.

**Important:** AWS prices and Free Tier eligibility change. Verify current pricing and service-specific terms before provisioning. A resource being small or idle does not guarantee it is free.