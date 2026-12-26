# START HERE — Solution Architect Track

**Read this first. It answers “what do I study today?” and “where do I start?”**

You are an experienced Lead Backend Engineer (Node.js, AWS, ~10 years) moving toward Solution Architect / Cloud Solution Architect. This track is not a beginner programming course. It is a structured path from architecture fundamentals to enterprise architecture, with hands-on AWS work and evidence.

**Your default starting point:** Level 1 → Module 1 → **Architecture Foundations** (3 × 60 minutes). Start there unless the diagnostic in §5 says otherwise.

**What to do in the next 10 minutes:** open `03-projects/EngineeringOS/docs/curricula/solution-architect-track/LEVEL-1-FOUNDATIONS.md`, read Module 1 only, and create a local folder for evidence:

```bash
mkdir -p ~/sa-track/evidence/level-1/module-1
```

Do not read all five levels. Do not create AWS resources today.

---

## 1. What should I study first?

**Level 1, Module 1: Architecture Foundations** — then Module 2 (Networking), then Module 3 (Linux/runtime/deployment).

Why this order:

- It gives you the vocabulary and the requirements/design separation that every later topic depends on.
- It uses a URL shortener you can reason about without AWS, so the first week produces a real artifact instead of orientation.
- Networking is the foundation for VPC, subnets, SGs, load balancers and every AWS lab.
- Runtime/deployment comes before AWS because “what the provider manages vs what you manage” only makes sense once you have run something.

## 2. Why study it first?

Because the most common architecture failure is not a missing AWS service; it is unclear requirements, unstated NFRs, and components drawn without responsibilities or boundaries. Those gaps show up in HLD reviews, cost estimates, security reviews and interviews. Level 1 is the cheapest place to close them, and it makes the later levels shorter.

## 3. What to avoid initially

- Advanced AWS services (multi-account landing zones, multi-region active-active, Kubernetes/ECS deep dives).
- Certification dumps and memorised SAA answers.
- Deep DSA/leetcode grinding — it is a separate interview gate, not architecture preparation.
- Cost optimisation before you have a cost model and a workload.
- Deploying to AWS before you have a budget, MFA, and a sandbox account.
- Collecting ten links per topic. One primary source, then the exercise.

## 4. Prerequisites

- Basic comfort with a terminal, JSON, HTTP and a text editor.
- No formal prerequisite for Module 1.
- For Module 2: basic IP/DNS exposure helps but is not required; the module teaches it.
- For Module 3: you should be able to run `node --version` and `docker --version`. If Docker is not installed, install it or use a remote container-friendly environment; do not skip the exercise.
- For AWS labs (later): an AWS account, MFA on root, a budget with alerts, and a sandbox account if possible.

## 5. Diagnostic (20 minutes, do it before Day 1)

Answer without notes. Score each 0–2: 0 = no, 1 = partial, 2 = confident.

| # | Statement | Score |
|---|---|---|
| 1 | I can trace a browser request from DNS through TCP/TLS to an HTTP response and name where a load balancer sits. | |
| 2 | I can write 5 functional requirements and 5 non-functional requirements that are measurable. | |
| 3 | I can containerise a small Node service and explain what belongs in the image vs runtime configuration. | |
| 4 | I can define a versioned API contract with validation, error cases, and tests. | |
| 5 | I can justify an index and explain a read/write trade-off for a key-value vs relational design. | |
| 6 | I can explain the shared responsibility model for a managed database. | |

Total: /12.

- **10–12:** start at Level 1 Module 2, and use Module 1 as a 30-minute refresher. Keep the L1 gate evidence later.
- **6–9:** start at Level 1 Module 1. This is the normal path.
- **0–5:** start at Level 1 Module 1 and do not skip it; consider 2 weeks for Level 1.

## 6. First week (7 days)

Constraints: weekdays ≈ 1 h, weekend ≈ 4 h. Every day has one topic, exact resources, a practical task, an expected output, and completion criteria. Keep evidence in `~/sa-track/evidence/level-1/module-1/`.

### Day 1 — Monday (60 min): Requirements vs design decisions

- **Topic:** L1-M1, part 1 — what software architecture is; architecture vs detailed design; functional vs non-functional requirements.
- **Resources:** AWS Well-Architected Framework — welcome: `https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html`; C4 model: `https://c4model.com/`.
- **Do:** Choose a URL shortener. Write 5 functional requirements and 5 NFRs with measurable targets (e.g. “p95 redirect < 100 ms at 100 rps”).
- **Expected output:** `url-shortener-requirements.md` with the 10 items and a one-line assumption for each.
- **Completion criteria:** every FR is testable; every NFR has a metric and a condition; you can name one requirement that is not a design decision.

### Day 2 — Tuesday (60 min): Components, boundaries, views

- **Topic:** L1-M1, part 2 — components, interfaces, dependencies, boundaries, trust zones; context and container diagrams.
- **Resources:** C4 model (`https://c4model.com/`); re-read your Day-1 notes.
- **Do:** Draw a context diagram and a container diagram (Mermaid or draw.io). Include client, DNS, LB, API service, database, and a cache if you choose one. Label each component’s responsibility and its interface.
- **Expected output:** `url-shortener-context.png`/`.drawio` and `url-shortener-container.png`/`.drawio`.
- **Completion criteria:** 6+ components, each with one responsibility; every diagram has a labelled trust boundary; you can point to where state lives.

### Day 3 — Wednesday (60 min): Request lifecycle and failure points

- **Topic:** L1-M1, part 3 — request lifecycle (client → DNS → network → LB → API → service → DB); synchronous vs asynchronous; stateless vs stateful.
- **Resources:** MDN HTTP overview: `https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview`.
- **Do:** Trace one create-short-link request and one redirect request. List at least 5 failure points and one mitigation for each.
- **Expected output:** `open-questions.md` with the traces, 5 failure points, mitigations, and unresolved trade-offs.
- **Completion criteria:** both traces include status codes and where a retry could be unsafe; each failure has a mitigation and a signal you would watch.

### Day 4 — Thursday (60 min): DNS, TCP/TLS, HTTP in practice

- **Topic:** L1-M2, part 1 — DNS resolution, records, TTL/caching; TCP vs UDP, ports, TLS/HTTPS; HTTP lifecycle, headers, status codes, connection reuse.
- **Resources:** MDN HTTP overview (same URL); Cloudflare Learning — networking/TLS: `https://www.cloudflare.com/learning/` (bot protection may block automated checks; it opens in a browser).
- **Do:** Run `dig`/`nslookup` and `curl -v` against a public HTTPS endpoint. Identify the DNS answer, the TLS handshake, and the HTTP request/response headers. Note connection reuse.
- **Expected output:** one-page network flow diagram + a short note explaining DNS → TCP/TLS → HTTP.
- **Completion criteria:** you can explain what happens between typing the URL and receiving the first byte, and why TLS is not the same as HTTP.

### Day 5 — Friday (60 min): CIDR, subnets, and private egress

- **Topic:** L1-M2, part 2 — IP/CIDR, public/private IPs, routing, NAT, firewalls, SGs vs NACLs, public/private subnets, LBs/reverse proxies/CDNs.
- **Resources:** AWS VPC user guide — what is a VPC: `https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html` (read the networking sections only).
- **Do:** Complete a CIDR worksheet (5 calculations: usable hosts, subnet ranges, split a /24 into four /26). Then explain how a private subnet reaches the internet without accepting unsolicited inbound traffic.
- **Expected output:** `cidr-worksheet.md` with answers and a short private-egress explanation.
- **Completion criteria:** your calculations are correct; you can distinguish SG (stateful, instance/enforce) from NACL (stateless, subnet) without notes.

### Day 6 — Saturday (4 h): Consolidate Level 1 Module 1–2

- **Topic:** L1-M1/M2 review + open questions.
- **Do (2 h):** re-read your artifacts, fill gaps, write `open-questions.md` properly (assumptions, unresolved trade-offs, what you would ask a reviewer).
- **Do (1 h):** record a 5–7 minute explanation of the URL shortener architecture (phone voice memo is fine). Use the L1 gate questions as a checklist.
- **Do (1 h):** answer 3 of the 6 L1 exit questions in writing, then re-answer one after 48 hours.
- **Expected output:** updated `open-questions.md` + a recording/transcript + 3 written answers.
- **Completion criteria:** you can explain the architecture without notes for 5 minutes; you have at least 3 open questions with why they matter; one answer was revised after the 48-hour re-test.

### Day 7 — Sunday (4 h): First runtime/deployment exercise (L1-M3 start)

- **Topic:** L1-M3 — processes, environment variables, logs, signals, containers, build vs runtime config, basic CI/CD stages.
- **Resources:** Docker Get Started: `https://docs.docker.com/get-started/`; re-read L1-M3 in `LEVEL-1-FOUNDATIONS.md`.
- **Do:** Run a small Node API locally (or use an existing one), containerise it, expose a port, pass config via environment variables, hit `/health`, inspect logs, then stop/restart and explain what state was lost.
- **Expected output:** `Dockerfile`, run instructions, a text/screenshot of the health endpoint and logs, and a short note “image vs runtime configuration”.
- **Completion criteria:** the container runs from a clean checkout; `/health` returns 200; you can name what is in the image vs what is injected at runtime; you explained what was lost on restart.

**Week 1 exit rule:** you have 4 artifacts (requirements, diagrams, network flow/CIDR, container evidence) and can speak for 5 minutes about the URL shortener. You do **not** need to finish L1-M4…M6 this week.

## 7. First month (weeks 2–4)

- **Week 2:** finish L1-M3 (deployment/rollback basics) and L1-M4 (backend refresher: OpenAPI, versioning, validation, errors, idempotency, tests). Deliver an OpenAPI spec + a small working API with tests + one ADR.
- **Week 3:** L1-M5 (data foundations: modelling, indexes, query plans, normalisation/denormalisation, SQL vs NoSQL, replication/partitioning, backups, cache invalidation). Deliver an ER diagram, schema, 3 indexed queries with rationale, and a relational-vs-key-value comparison.
- **Week 4:** L1-M6 (cloud fundamentals: IaaS/PaaS/SaaS/serverless, regions/AZs/edge, shared responsibility, HA vs DR, cost basics). Deliver a cloud deployment sketch, shared-responsibility table, and cost-driver list. Then take the L1 gate and write the first weekly log entry.

If a week slips, keep the sequence and extend the calendar; do not move to AWS labs early.

## 8. When to begin AWS labs

Begin **after the L1 gate** and only after the mandatory setup is complete:

1. AWS Budget with email alerts.
2. MFA on root; do not use root for daily work.
3. A dedicated learning/sandbox account if possible.
4. A naming/tagging convention (`project`, `owner`, `environment`, `expires-on`).
5. A recorded region and a cleanup checklist.

First lab: **AWS-01 IAM role and least-privilege policy** (low cost, no long-lived keys), then **AWS-02 VPC, subnets and routing** (the app already has an enriched two-AZ VPC lab). Do not start with RDS, NAT-heavy designs, or multi-region.

Rule: every lab has a teardown step. If you cannot clean it up, do not start it.

## 9. When to begin architecture projects

- **Project 1 — URL Shortener (Levels 1–3):** start the *example system* in week 1 (requirements + diagrams only). Build the working API in week 2–3. Complete the portfolio pack after L3.
- **Project 2 — Notification Platform (Levels 2–4):** start after L2, when queues/retries/idempotency are fresh. Build the event flow and failure tests before the AWS deployment.
- **Project 3 — Production-Ready AWS Application (Level 4):** start after L4-M7, when IaC and delivery are covered. Deploy, observe, secure, and tear down.
- **Project 4 — Enterprise Architecture Case Study (Level 5):** design-only until the final capstone. No expensive deployment required.

Projects build on each other: the URL shortener becomes the L4 capstone; the notification platform becomes the L2/L4 async case study; the enterprise case study uses the same artifacts at a larger scale.

## 10. How you will know you understand a topic

You understand it when you can, without notes:

1. Explain it in 2–3 minutes, including one trade-off and one common mistake.
2. Do the exercise or lab without following a step-by-step recipe.
3. Produce the expected artifact (diagram, ADR, test output, cost sheet).
4. Answer a representative interview question and handle one follow-up (“what changes if…?”).
5. Teach it briefly to someone else or write it as if for a reviewer.

If you can only recite, it is knowledge=1. If you can explain and do guided practice, it is 2. If you can independently apply, defend trade-offs, and answer follow-ups, it is 3.

## 11. How you progress to the next level

1. Complete the current level’s topics with evidence for all applicable dimensions.
2. Pass the level gate (verbal + artifact). For L3/L4/L5, the gate includes a portfolio or deployment pack.
3. Record the gate date and evidence links in `PROGRESS-TRACKER.md`.
4. Only then start the next level’s first topic. If a prerequisite is missing, do the prerequisite instead — the next step is blocked by design.

**If you are unsure whether you are ready:** do the gate out loud. If you stall, that is the next topic, not a failure.