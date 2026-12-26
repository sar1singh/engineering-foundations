# Level 1 — Architecture and Engineering Foundations

**Outcome:** reason about a small production service from requirements through components, network boundaries, data and deployment. This level builds the vocabulary needed for the later AWS and HLD material.

**Indicative effort:** 3–4 weeks at ~9 h/week. Move faster through topics you can already demonstrate confidently.

**Completeness rule:** a module is complete when the practical exercise is done, the expected output exists, and you can answer the interview questions without notes.

---

## Module 1 — Architecture Foundations (START HERE)

**Why it matters for a Solution Architect:** almost every architecture disagreement is really a requirements or NFR disagreement. If you cannot separate a requirement from a design decision, your HLD will defend a preference instead of a constraint.

**Learning objectives**
- Explain software architecture and the difference between architecture and detailed design.
- Write functional requirements and measurable non-functional requirements (NFRs).
- Identify components, interfaces, dependencies, boundaries and trust zones.
- Trace a request from client to database and back, including synchronous vs asynchronous and stateless vs stateful boundaries.
- Choose an appropriate diagram level (context, container, component, deployment).

**Prerequisites:** none. Basic terminal/HTTP comfort helps.

**Concepts to understand**
- What software architecture is; architecture vs detailed design.
- Functional requirements vs non-functional requirements (NFRs).
- Components, interfaces, dependencies, boundaries and trust zones.
- Request lifecycle: client, DNS, network, load balancer, API, service, database.
- Synchronous vs asynchronous communication.
- Stateless vs stateful services.
- Architecture diagrams: context, container, component and deployment views.

**Recommended resources**
- AWS Well-Architected Framework — welcome: `https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html`
- C4 model: `https://c4model.com/`

**Practical exercise**
1. Choose a URL shortener as the example system.
2. Write 5 functional requirements and 5 NFRs.
3. Draw a context diagram and a container-level diagram.
4. Trace one create-short-link request and one redirect request.
5. Identify at least five failure points and one mitigation for each.

**Expected output**
- `url-shortener-requirements.md`
- `url-shortener-context.png` or `.drawio`
- `url-shortener-container.png` or `.drawio`
- `open-questions.md` with assumptions and unresolved trade-offs

**Estimated learning time:** 3 sessions × 60 minutes.

**Interview questions**
- What is the difference between a requirement and a design decision?
- Why separate a load balancer, API service and database?
- What changes if the API service is stateful?
- Which NFRs influence architecture most?

**Completion criteria**
- Every FR is testable; every NFR has a metric and a condition.
- Diagrams have 6+ components with responsibilities and a labelled trust boundary.
- Both traces include status codes and at least one place where a retry would be unsafe.
- 5 failure points each have a mitigation and a signal.
- You can answer all four interview questions without notes.

**Next topic:** Module 2 — Networking for Architects.

---

## Module 2 — Networking for Architects

**Why it matters:** every AWS boundary (VPC, subnets, SGs, NACLs, load balancers, endpoints) is networking. A weak network model produces insecure or unusable designs that only appear in production.

**Learning objectives**
- Explain IP, CIDR, subnet masks, public/private addresses and usable ranges.
- Explain DNS resolution, records, TTL and caching.
- Compare TCP/UDP, ports, TLS/HTTPS and the HTTP request lifecycle.
- Explain routing, NAT, firewalls, SGs vs NACLs, public/private subnets, ingress/egress.
- Explain load balancers, reverse proxies and CDNs in a request path.

**Prerequisites:** Module 1 (requirements/components) or equivalent.

**Concepts to understand**
- IP, CIDR, subnet masks, public/private IPs.
- DNS resolution, records, TTL and caching.
- TCP vs UDP, ports, TLS and HTTPS.
- HTTP request lifecycle, headers, status codes, connection reuse.
- Routing, NAT, firewalls, security groups and network ACLs.
- Public vs private subnets; ingress and egress.
- Load balancers, reverse proxies and CDNs.

**Recommended resources**
- MDN HTTP overview: `https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview`
- Cloudflare Learning Center (DNS, CDN, TLS, networking): `https://www.cloudflare.com/learning/` (bot protection may block automated checks; it opens in a browser)
- AWS VPC documentation: `https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html`

**Practical exercise**
- Trace `https://example.com` from browser to server using `dig`/`nslookup` and `curl -v`.
- Calculate usable address ranges for a few CIDR blocks, including splitting a /24 into four /26s.
- Explain how a private subnet reaches the internet without accepting unsolicited inbound traffic.
- Use browser developer tools to inspect a request and its timing.

**Expected output**
- One-page network flow diagram.
- CIDR worksheet with answers.
- A written explanation of DNS → TCP/TLS → HTTP.

**Estimated learning time:** 4–5 hours.

**Interview questions**
- What happens between typing a URL and receiving the first response byte?
- How does a private subnet reach the internet without accepting inbound traffic?
- How do you choose between a load balancer, a reverse proxy and a CDN?
- What is the difference between a security group and a network ACL?

**Completion criteria**
- CIDR calculations are correct and justified.
- You can explain DNS caching/TTL and why it matters for failover.
- You can describe private egress and the role of a NAT gateway without conflating it with a public subnet.
- You can explain TLS vs HTTP and what a load balancer terminates.

**Next topic:** Module 3 — Linux, Runtime and Deployment Basics.

---

## Module 3 — Linux, Runtime and Deployment Basics

**Why it matters:** deployment failures are usually runtime and configuration failures: missing env vars, wrong signals, unlogged errors, state that should have been externalised. This module makes the boundary between image, runtime and infrastructure concrete.

**Learning objectives**
- Explain processes, threads, memory, filesystems and permissions at a working level.
- Explain environment variables, logs, signals and exit codes.
- Contrast reverse proxy and application server roles.
- Explain container image, container, registry, ports, volumes and environment.
- Distinguish build vs runtime configuration and describe basic CI/CD stages and rollback.

**Prerequisites:** Module 1; basic command line.

**Concepts to understand**
- Processes, threads, memory, filesystems and permissions.
- Environment variables, logs, signals and exit codes.
- Reverse proxy and application server roles.
- Containers: image, container, registry, ports, volumes and environment.
- Build vs runtime configuration.
- Basic CI/CD stages and rollback concepts.

**Recommended resources**
- Docker Get Started: `https://docs.docker.com/get-started/`
- Re-read L1-M1 request lifecycle notes.

**Practical exercise**
- Run a Node.js API locally.
- Containerise it with Docker.
- Expose a port, pass configuration through environment variables and inspect logs.
- Stop and restart the container; explain what state is lost.

**Expected output**
- Dockerfile and run instructions.
- Screenshot or text output showing the health endpoint and logs.
- Short note: what belongs in an image vs runtime configuration?

**Estimated learning time:** 3–4 hours.

**Interview questions**
- Why is statelessness important for horizontal scaling?
- What happens to in-memory state when a container is replaced?
- How do you decide between a reverse proxy and an application-level gateway?
- What would you log for a failed request, and what would you never log?

**Completion criteria**
- The container runs from a clean checkout and `/health` returns 200.
- You can name what is baked into the image vs injected at runtime.
- You can explain the signal/exit behaviour you observed.
- You can describe one rollback idea and its limit.

**Next topic:** Module 4 — Backend Architecture Refresher.

---

## Module 4 — Backend Architecture Refresher

**Why it matters:** architects design the contracts and failure behaviour of services, not just their boxes. API semantics, idempotency and error design determine whether a system is safe to retry.

**Learning objectives**
- Design versioned API contracts with pagination, validation, errors and idempotency.
- Distinguish authentication from authorisation.
- Compare layered architecture, modular monoliths and service boundaries.
- Apply timeouts, retries and safe failure handling.
- Explain the testing pyramid and when contract testing matters.

**Prerequisites:** Modules 1–2; basic Node.js/JavaScript.

**Concepts to understand**
- API contracts, REST semantics, pagination and versioning.
- Authentication vs authorisation.
- Layered architecture, modular monoliths and service boundaries.
- Validation, error handling, timeouts and configuration.
- Idempotency and safe retries.
- Testing pyramid and contract testing.

**Recommended resources**
- MDN HTTP overview: `https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview`
- Existing EngineeringOS topics: `validation`, `error-handling`, `logging`, `config-management`, `api-design-contracts`

**Practical exercise**
- Design a versioned API for creating and resolving short links.
- Define request/response schemas and error cases.
- Add validation, structured logs and a health endpoint to a small Node.js service.

**Expected output**
- OpenAPI specification.
- API implementation and tests.
- One ADR explaining a design choice.

**Estimated learning time:** 4–5 hours.

**Interview questions**
- How do you make a create operation safe to retry?
- When is 202 appropriate, and when is it a sign of a missing async boundary?
- How do you version an API without breaking existing clients?
- What belongs in a validation error versus a server error?

**Completion criteria**
- The API contract covers create, resolve, errors and versioning.
- Tests pass and include at least one idempotency or duplicate-submit case.
- The ADR states context, decision, consequences and reversibility.
- You can explain why a retry is safe for one operation and not another.

**Next topic:** Module 5 — Data and Storage Foundations.

---

## Module 5 — Data and Storage Foundations

**Why it matters:** data access patterns drive service and database design. Choosing a database before knowing the read/write pattern is one of the most expensive early mistakes.

**Learning objectives**
- Model entities with keys, constraints and transactions.
- Explain indexes, query plans and common performance issues.
- Compare normalisation and denormalisation.
- Compare SQL and NoSQL access patterns.
- Explain replication, partitioning/sharding, backups, cache fundamentals and invalidation.

**Prerequisites:** Modules 1 and 4; basic SQL.

**Concepts to understand**
- Relational modelling, keys, constraints and transactions.
- Indexes, query plans and common performance issues.
- Normalisation vs denormalisation.
- SQL vs NoSQL access patterns.
- Replication, partitioning/sharding and backups.
- Cache fundamentals and cache invalidation.

**Recommended resources**
- Existing EngineeringOS topics: `indexes`, `query-tuning`, `replication-basics`, `partitioning`, `select`, `joins`
- AWS RDS/DynamoDB docs when you reach Level 4 (read later, not now)

**Practical exercise**
- Model users and short links in a relational database.
- Add indexes for lookup patterns and explain why.
- Compare a relational design with a key-value design for redirects.
- Explain read/write trade-offs and consistency requirements.

**Expected output**
- ER diagram and schema.
- 3 example queries with index rationale.
- Storage decision comparison.

**Estimated learning time:** 4–5 hours.

**Interview questions**
- When would a key-value store beat a relational database for redirects?
- What does an index cost, and when does it hurt writes?
- How would you shard a link table, and what would you shard by?
- What is the difference between replication and partitioning?

**Completion criteria**
- The ER diagram has keys, relationships and constraints.
- Each index is tied to a query and a write cost.
- You can explain consistency requirements for a link count vs a link record.
- You can name one backup/restore assumption.

**Next topic:** Module 6 — Cloud Fundamentals.

---

## Module 6 — Cloud Fundamentals

**Why it matters:** cloud choice is mostly a trade-off between managed responsibility, operational cost, latency, compliance and lock-in. The shared responsibility model tells you what you still own.

**Learning objectives**
- Explain IaaS, PaaS, SaaS and serverless.
- Explain regions, Availability Zones and edge locations.
- Apply the shared responsibility model.
- Map identity, network, compute, storage and managed services to responsibilities.
- Distinguish high availability from disaster recovery.
- Identify compute, storage, data transfer and managed-service cost drivers.

**Prerequisites:** Modules 2 and 5.

**Concepts to understand**
- IaaS, PaaS, SaaS and serverless.
- Regions, Availability Zones and edge locations.
- Shared responsibility model.
- Identity, network, compute, storage and managed services.
- High availability vs disaster recovery.
- Cloud cost basics: compute, storage, data transfer and managed-service pricing.

**Recommended resources**
- AWS Well-Architected Framework: `https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html`
- AWS Architecture Center: `https://aws.amazon.com/architecture/`
- Existing EngineeringOS AWS topics: `iam`, `vpc`, `ec2`, `s3`, `rds`, `lambda`, `sqs-sns`, `dynamodb`

**Practical exercise**
- Map the URL shortener components to cloud service categories.
- Identify what the cloud provider manages vs what the team manages.
- Estimate the cost drivers (do not optimise exact pricing yet).

**Expected output**
- Cloud deployment sketch.
- Shared responsibility table.
- List of assumptions and cost drivers.

**Estimated learning time:** 3–4 hours.

**Interview questions**
- What do you still own when you use a managed database?
- When is serverless a worse choice than containers?
- How would you reason about cost before deployment?
- What is the difference between HA and DR?

**Completion criteria**
- The deployment sketch shows regions/AZs and data boundaries.
- The responsibility table has at least 8 rows with provider/team split.
- You can name 5 cost drivers and which are usage-based.
- You can explain HA vs DR with an example.

**Next:** Level 1 Gate, then Level 2.

---

## Level 1 Gate

You may progress when you can, without notes:

1. Explain the URL shortener architecture in 5–7 minutes.
2. Trace a request from DNS to the database and back.
3. Explain public/private networking and basic security boundaries.
4. Explain your data model and index choices.
5. Identify key NFRs and at least three failure modes.
6. Show a small working API and its deployment/container evidence.

If you cannot explain a topic, revisit it. Do not use time spent as the completion metric.

**Gate evidence:** the four artifacts from Modules 1–3, the Module 4/5 outputs, the Module 6 sketch, and a 5–7 minute recording or live walkthrough.