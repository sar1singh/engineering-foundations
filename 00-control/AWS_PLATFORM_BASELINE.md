# AWS Platform Baseline — SarwanLabs (portfolio + Directus + 3 serverless demos)

> **Status:** 2026-12-22 · **Decisions:** §1 · **Nothing deployed.** No AWS resources have been created and no credentials live in this repo.

## 1. Decisions locked 2026-12-22

| # | Decision | Why |
|---|---|---|
| 1 | One human admin: single IAM user, console + MFA, **no access key** | Single person; no org, no Identity Center |
| 2 | No AWS Organizations, no IAM Identity Center | Minimal bootstrap. Add Identity Center only when a second human or second account appears |
| 3 | Root: MFA, no access keys, break-glass only | Billing / account closure / recovery |
| 4 | CI + Terraform = GitHub Actions OIDC → per-env IAM role, **no static keys** | No long-lived secrets in GitHub or in chat |
| 5 | **B1 Gate G2 scrapped 2026-12-22** — portfolio and demo build are unblocked | B1 promotion stays paused in `DRAFT` and is **not** a prerequisite |
| 6 | NDA ban unchanged | Zero EPAM KB cases, zero SAS Mod 4 slides, zero *Going Green*, zero Cox internals — in public repos, videos, and the portfolio |
| 7 | App Runner is **not** an option | Stopped onboarding new customers 2026-04-30; use ECS Fargate (or ECS Express Mode) |

Tradeoff accepted and documented: one human with `AdministratorAccess` is pragmatic for a solo account. Compensating controls: MFA, no access key, that identity never used by CI, CloudTrail on, and separate least-privilege roles for every automated path.

## 2. Target architecture

| Layer | Choice | Guardrail |
|---|---|---|
| Region | `ap-south-1` for compute/data; `us-east-1` only for the CloudFront certificate | ACM for CloudFront must be in `us-east-1` |
| Static portfolio | Private S3 + CloudFront with OAC, HTTPS-only, HSTS + security headers, 403/404 → `/index.html` | No public bucket; no OAC-less distribution; CI syncs content and invalidates |
| Directus | ECS Fargate (2 tasks prod / 1 staging) behind ALB + WAF; RDS PostgreSQL (Multi-AZ prod / single-AZ staging); S3 for uploads; Secrets Manager for DB and admin credentials; CloudWatch logs with retention | One-off migration/bootstrap task before scaling app tasks (never let two containers race schema migrations); admin subdomain gated (Cloudflare Access or IP allowlist), not open |
| Serverless demos | Per-demo: API Gateway HTTP API + Lambda (Node 22 / TypeScript) + DynamoDB on-demand with PITR. Demo 2 adds SQS + DLQ. Demo 3 adds S3 documents + metadata-filtered pre-retrieval ACL in Lambda | No OpenSearch Serverless (per-hour minimum cost); separate state per demo; alarms on errors, throttles, and DLQ depth |
| Network | 2 AZs; ALB in public subnets, Fargate and RDS in private; one NAT Gateway; S3 gateway endpoint | NAT cost is the main line item — document it rather than hiding it |
| DNS / TLS | Single zone: apex + `www` + `admin.` + one hostname per demo (or paths, see §7) | Low TTL (60–300s) for cutover; certificate per hostname; renewal automated |
| Security | CloudTrail (multi-region, log file validation), GuardDuty, IAM Access Analyzer, ~10 Config rules, KMS per data plane, WAF managed rule groups + rate limit on public entry points | Block Public Access on every bucket; no `0.0.0.0/0` on 22/3306; no long-lived keys |
| Backup / recovery | RDS automated backups + PITR (7–14d prod), DynamoDB PITR (35d), S3 versioning + lifecycle (30d noncurrent) | Restore drill is a **production gate**, not a later task. Documented target: RPO ~5 min, RTO ~1 h, single region |
| Budget | AWS Budgets: $1 zero-spend alert, $10/$25/$50/$75 actual + forecast, Cost Anomaly Detection daily; billing alarm in `us-east-1` | Billing/CE permissions are denied to CI and any agent role, never granted |

Indicative monthly cost (estimate, `UNVERIFIED`): Directus prod ~$90–130, staging ~$40–60, demos <$15, static <$2, plus NAT/observability drift. Budget ceiling is an open decision (§7).

## 3. Identity bootstrap order

1. **Root (console, you):** MFA (passkey preferred), delete any root access keys, confirm alternate contacts and billing profile.
2. **Group `sarwanlabs-admins`** → `AdministratorAccess`. **User `admin-sarwan`** → console access only, MFA enrolled, **no access key**. All daily work runs as this user.
3. **No `agent-*`/`opencode` long-lived keys.** If the agent needs AWS access, use a separate read-only role or a short-lived session you start. Never paste keys into this repo, chat, or a shell history.
4. **GitHub OIDC (after step 2):** OIDC provider `token.actions.githubusercontent.com`; roles `sarwanlabs-tf-plan` (read-only) and `sarwanlabs-tf-apply-prod` / `-staging` (write scoped to their state prefix and resource tiers). Trust policy pinned to `repo:sar1singh/engineering-foundations` + `environment:prod|staging`. CI gets `permissions: id-token: write` and nothing else.
5. **Bootstrap state** with the admin identity, then every later apply runs as the CI role.

The 2026-12-21 `AWS_IAM_SETUP.md` (IAM users `admin-sarwan` + `agent-opencode`, `PowerUserAccess`) is superseded by this doc and by the runbook in `lifeos-hq`.

## 4. State

- One S3 bucket, versioned, SSE-KMS, Block Public Access, TLS-only bucket policy, access logging. Key scheme: `<env>/<layer>/terraform.tfstate` — e.g. `prod/app`, `prod/data`, `staging/app`, `bootstrap`.
- Terraform ≥ 1.10 with native S3 locking (`use_lockfile = true`); no DynamoDB lock table. If stuck on an older version, add a lock table keyed by state path.
- State contains secrets (RDS password). KMS + a bucket policy that only the deploy role can read/write its prefix. Never commit state, plans, or tfvars containing secrets.

## 5. Layout and commands

```
envs/bootstrap/     state bucket, OIDC provider, deploy roles (applied once, admin identity)
envs/prod/          network, data (RDS/S3), app (ECS/ALB), static-site, dns
envs/staging/       same layers, smaller
envs/demo-{1,2,3}/  independent serverless stacks, own state
modules/{network,data,static-site,directus,serverless,observability}/
```

Separate **directories** for prod/staging, not workspaces — a workspace typo must not be able to touch production.

```bash
# once, as admin-sarwan
cd envs/bootstrap && terraform init && terraform apply

# every other stage, as the CI role (or admin for manual rescue)
cd envs/prod/app
terraform init \
  -backend-config="bucket=<STATE_BUCKET>&key=prod/app/terraform.tfstate&region=ap-south-1&use_lockfile=true"
terraform fmt -check && terraform validate
terraform plan -out=tfplan -var-file=prod.tfvars
terraform apply tfplan          # CI: plan on PR, apply only after environment approval
```

`.gitignore` must include `*.tfstate*`, `*.tfplan`, `*.tfvars` with secrets, `envs/**/terraform.tfstate.backup`.

## 6. Phases (Day 0 = 2026-12-22)

| Phase | Days | Work | Exit gate |
|---|---|---|---|
| 0 Foundation | 0–3 | Root MFA/key cleanup, admin user + MFA, budgets + billing alarm, CloudTrail, OIDC roles, bootstrap state (stack in `envs/bootstrap`, Terraform-validated, not yet applied) | Identity is non-root; billing alarm exists; no root keys; CI role cannot call `iam:*`/`billing:*` |
| 1 Static site | 3–7 | Network, S3 + CloudFront, ACM, DNS, CI deploy | Portfolio live over HTTPS; S3 not public; destroy tested in a scratch state |
| 2 Directus staging | 8–14 | Staging stack (single-AZ RDS, 1 task, S3, Secrets), synthetic content, admin gated, backup + restore drill | You can log in, publish, and a restored RDS works |
| 3 Directus production | 15–21 | Multi-AZ RDS, 2 tasks, WAF, retention, cutover, rollback runbook | Prod verified; rollback rehearsed |
| 4 Demos | 15–30 | Demo 1–3 serverless, alarms, DLQ, public URLs, README + measured benchmark | Each demo cold-starts, rejects bad input, and its alarm fires in a test |
| 5 Harden | 31–60 | Config rules, GuardDuty review, cost optimization, runbook/ADR, restore re-drill | You can explain every resource's cost and blast radius |

Phase 1 is blocked only on the domain/DNS decision (§7). Phases 0, 2-design, and 4 can proceed without it.

## 7. Open decisions (not invented here)

| Decision | Why it blocks |
|---|---|
| Domain + DNS provider (Cloudflare / Route53 / other), apex/`www`, `admin.` and demo hostnames | Phase 1 cannot go live without nameservers and a cert validation path |
| Directus as **runtime CMS** (portfolio reads content at runtime) vs **authoring tool feeding a static build** | Changes whether the portfolio calls an API at runtime and what the static site can depend on |
| Monthly cost ceiling | Decides single vs multi-AZ, 1 vs 2 tasks, and whether NAT is worth it |
| Demo addressing (subdomains vs paths) | Affects DNS, certificates, and per-demo ALB/CloudFront choices |

Default if you say "proceed" without answering: domain TBD (Phase 1 waits), Directus = runtime CMS, $100/month ceiling, demos on subdomains.

## 8. Non-goals

No multi-region DR, no Kubernetes in AWS (k3s stays local per the career plan), no Aurora, no OpenSearch Serverless, no full compliance program, no per-demo VPC. The demos' proof is local `docker compose`/k3s; the cloud path is a thin production wrapper, not new feature scope.

## 9. Verification after bootstrap

- `aws sts get-caller-identity` returns `admin-sarwan`, not root.
- Console shows no root access keys; `admin-sarwan` has MFA and no access keys.
- Budget + billing alarm exist in `us-east-1`; CloudTrail recording on; S3 Block Public Access on every bucket.
- `terraform plan` is clean with the CI role; the CI role is denied `iam:*`, `organizations:*`, `billing:*`, `ce:*`.
- State locking confirmed (second `plan` while the first holds the lock errors or waits, as configured).
