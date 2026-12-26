# Level 5 — Advanced and Enterprise Architecture

**Outcome:** make and defend architecture decisions across organisations, regions, legacy estates, security boundaries, resilience and cost.

**Indicative effort:** 4–6 weeks.

**Completeness rule:** a module is complete when its artifacts exist and you can defend the trade-offs under changed constraints.

---

## Module 1 — High Availability and Disaster Recovery

**Why it matters:** HA and DR are business commitments expressed as architecture. Choosing a pattern without RTO/RPO and cost context produces systems that are either over-engineered or unable to recover.

**Learning objectives**
- Compare multi-AZ vs multi-region and active-active/active-passive/pilot-light.
- Apply RTO/RPO and recovery tiers.
- Explain data replication, failover, DNS routing and split-brain risks.
- Design backup strategy, restore testing and game days.

**Prerequisites:** Level 4 Modules 4 and 6.

**Concepts to understand**
- Multi-AZ vs multi-region.
- Active-active, active-passive and pilot-light patterns.
- RTO/RPO and recovery tiers.
- Data replication, failover, DNS routing and split-brain risks.
- Backup strategy, restore testing and game days.

**Recommended resources**
- Existing EngineeringOS topic: `backup-dr`
- AWS Well-Architected Framework — reliability pillar (DR strategies)

**Practical exercise**
- Design a multi-region architecture for a critical service.
- Compare cost, complexity, recovery time and data-loss risk.
- Write a disaster recovery runbook and test plan.

**Expected output:** topology diagram, RTO/RPO table, failover sequence and runbook.

**Estimated learning time:** 6–8 hours.

**AWS lab:** HA/DR tabletop and optional lab (multi-region resources can be expensive; tabletop is preferred).

**Interview questions**
- How do you choose RTO/RPO for a given business?
- What is split-brain, and how do you reduce the risk?
- How would you test a failover without affecting production?

**Completion criteria**
- Every tier has an RTO/RPO and a cost/complexity note.
- The runbook includes detection, decision, failover, verification and communication.
- You have a restore test plan, not just a backup plan.
- You can explain why active-active is not automatically better.

**Next topic:** Module 2 — Enterprise AWS Organisation and Governance.

---

## Module 2 — Enterprise AWS Organisation and Governance

**Why it matters:** enterprise architecture is partly organisational. Account boundaries, guardrails and central logging determine whether scale stays secure and observable.

**Learning objectives**
- Explain AWS Organizations, accounts and OUs.
- Describe Control Tower concepts, SCPs and guardrails.
- Design centralised logging, identity federation and delegated administration.
- Plan network segmentation and shared services.
- Apply policy-as-code and compliance evidence.

**Prerequisites:** Level 5 Module 1; Level 4 Module 6.

**Concepts to understand**
- AWS Organizations, accounts and organisational units.
- Control Tower concepts, SCPs and guardrails.
- Centralised logging, identity federation and delegated administration.
- Network segmentation and shared services.
- Policy-as-code and compliance evidence.

**Recommended resources**
- AWS Organizations docs / Control Tower docs (official AWS documentation)
- Existing EngineeringOS topics: `kms`, `cloudtrail`, `security-threat-modeling`

**Practical exercise**
- Design a multi-account landing zone for dev, test, prod, security and shared services.
- Define account vending, baseline controls and exception handling.

**Expected output:** landing-zone diagram, account matrix, guardrail catalogue.

**Estimated learning time:** 6–8 hours.

**AWS lab:** None required (design-only; a real landing zone is a governance change, not a sandbox exercise).

**Interview questions**
- Why separate accounts rather than just VPCs?
- What can an SCP prevent that an IAM policy cannot?
- How do you handle an exception to a guardrail?

**Completion criteria**
- The account matrix maps purpose, data, network and logging.
- Guardrails include at least one preventive and one detective control.
- The exception process has an owner and expiry.
- You can explain the blast radius of each OU.

**Next topic:** Module 3 — Security Architecture.

---

## Module 3 — Security Architecture

**Why it matters:** security architecture reduces attack surface and limits blast radius. It also has to be operable; controls nobody can monitor become risk.

**Learning objectives**
- Apply threat modelling and attack-surface reduction.
- Explain zero-trust principles and workload identity.
- Design key management, rotation and separation of duties.
- Apply data classification, residency and retention.
- Design detection, response and evidence collection.
- Apply secure SDLC and supply-chain security.

**Prerequisites:** Level 5 Modules 1–2; Level 2 Module 5.

**Concepts to understand**
- Threat modelling and attack-surface reduction.
- Zero-trust principles and workload identity.
- Key management, rotation and separation of duties.
- Data classification, residency and retention.
- Detection, response and evidence collection.
- Secure SDLC and supply-chain security.

**Recommended resources**
- Existing EngineeringOS topics: `security-threat-modeling`, `oauth-oidc-jwt`, `ssrf-secrets-injection`
- AWS Well-Architected Framework — security pillar

**Practical exercise**
- Threat-model the capstone.
- Define preventive, detective and corrective controls.
- Create a security architecture review checklist.

**Expected output:** threat model, control matrix and residual-risk register.

**Estimated learning time:** 6–8 hours.

**AWS lab:** None required (design/evidence only; avoid deploying additional security infrastructure for practice).

**Interview questions**
- How does zero-trust differ from perimeter security in practice?
- How do you separate duties in a multi-account setup?
- What belongs in a residual-risk register?

**Completion criteria**
- Each threat has a control, an owner and a residual-risk rating.
- The checklist covers identity, network, data, workload and supply chain.
- You can explain a control that is deliberately not implemented and why.

**Next topic:** Module 4 — Migration and Modernisation.

---

## Module 4 — Migration and Modernisation

**Why it matters:** most architecture work happens in an existing estate. Migration strategy is a business and operational programme, not a re-platforming exercise.

**Learning objectives**
- Assess applications and portfolio readiness.
- Apply the 7 Rs migration strategies.
- Compare rehost, replatform, refactor and retire with business constraints.
- Apply the strangler pattern, data migration and coexistence.
- Plan cutover, rollback and migration waves.
- Manage legacy integration and operational transition.

**Prerequisites:** Level 5 Modules 1 and 3.

**Concepts to understand**
- Discovery and application portfolio assessment.
- 7 Rs migration strategies.
- Rehost, replatform, refactor and retire trade-offs.
- Strangler pattern, data migration and coexistence.
- Cutover, rollback and migration waves.
- Legacy integration and operational transition.

**Recommended resources**
- Existing EngineeringOS topics: `build-buy-cost-reliability-tradeoffs`
- AWS Migration Hub / Migration strategies documentation (official AWS)

**Practical exercise**
- Create a migration strategy for a legacy three-tier application.
- Compare rehost vs replatform vs refactor using business constraints.
- Produce a phased migration plan with risks and rollback.

**Expected output:** current/target state diagrams, migration waves, risk register and ADRs.

**Estimated learning time:** 6–8 hours.

**AWS lab:** None required (design-only; migration involves production systems and is not a sandbox lab).

**Interview questions**
- When is rehost the right answer despite being unglamorous?
- How does the strangler pattern reduce risk?
- What makes a cutover reversible?

**Completion criteria**
- Each wave has scope, dependencies, rollback and success criteria.
- The 7-R selection is justified per application.
- Data migration includes validation and reconciliation.
- You can name the operational transition owner.

**Next topic:** Module 5 — Cost and Performance Architecture.

---

## Module 5 — Cost and Performance Architecture

**Why it matters:** cost is an architectural constraint, not a finance afterthought. Unit economics and performance shape the design as much as latency does.

**Learning objectives**
- Apply cost allocation, tagging, budgets and anomaly detection.
- Identify compute/storage/network cost drivers.
- Explain rightsizing, autoscaling, reserved capacity and savings plans.
- Apply performance testing, bottleneck analysis and capacity planning.
- Use unit economics and cost per transaction.

**Prerequisites:** Level 5 Modules 1 and 4; Level 4 Module 7.

**Concepts to understand**
- Cost allocation, tagging, budgets and anomaly detection.
- Compute/storage/network cost drivers.
- Rightsizing, autoscaling, reserved capacity and savings plans concepts.
- Performance testing, bottleneck analysis and capacity planning.
- Unit economics and cost per transaction.

**Recommended resources**
- Existing EngineeringOS topics: `cost-optimization`, `build-buy-cost-reliability-tradeoffs`, `load-testing-capacity`
- AWS Pricing documentation (verify current prices before modelling)

**Practical exercise**
- Build a monthly cost model for the capstone at three traffic levels.
- Identify the largest cost sensitivities.
- Propose two cost reductions and quantify their trade-offs.

**Expected output:** cost model, assumptions, sensitivity analysis and optimisation ADR.

**Estimated learning time:** 6–8 hours.

**AWS lab:** None required (modelling only; avoid standing up expensive resources to test a cost model).

**Interview questions**
- What is the largest cost driver in your design, and why?
- How would you reduce cost without hurting reliability?
- What is cost per transaction, and how would you measure it?

**Completion criteria**
- The model includes compute, storage, transfer, managed services and a growth scenario.
- Each optimisation has a quantified saving and a reliability/complexity trade-off.
- You can identify the assumption that would change the model most.
- You can explain unit economics for one transaction.

**Next topic:** Module 6 — Architecture Leadership and Executive Communication.

---

## Module 6 — Architecture Leadership and Executive Communication

**Why it matters:** architecture decisions are adopted through people. Clear options, risks and costs influence more than a diagram.

**Learning objectives**
- Articulate architecture principles and standards.
- Maintain decision records and technical governance.
- Align stakeholders and influence without authority.
- Frame risk and executive trade-offs.
- Plan roadmaps, deprecation and technical debt strategy.

**Prerequisites:** Level 5 Modules 2–5.

**Concepts to understand**
- Architecture principles and standards.
- Decision records and technical governance.
- Stakeholder alignment and influence without authority.
- Risk communication and executive trade-off framing.
- Roadmaps, deprecation and technical debt strategy.

**Recommended resources**
- Existing EngineeringOS reference: `architecture-review`
- Existing career topic: `promotion-packet-star-stories` (communication/evidence, not architecture content)

**Practical exercise**
- Present a 15-minute architecture proposal.
- Explain business impact, options, risks, cost and phased delivery.
- Defend decisions under changed constraints.

**Expected output:** executive architecture brief, review deck and decision log.

**Estimated learning time:** 6–8 hours.

**AWS lab:** None required (presentation/defence only).

**Interview questions**
- How do you present a trade-off an executive can act on?
- What do you do when a stakeholder rejects your constraint?
- How do you keep a roadmap honest when priorities change?

**Completion criteria**
- The brief leads with the decision, options, risks, cost and recommendation.
- The decision log records context, choice, consequences and review date.
- You defended one decision under a changed constraint.
- At least one dependency/owner is named.

---

## Final Capstone

Prepare an enterprise architecture package for a realistic business scenario:
- Business goals, constraints and NFRs.
- Current-state and target-state diagrams.
- AWS multi-account and network architecture.
- Application/service and data architecture.
- Security and governance controls.
- Availability and DR strategy with RTO/RPO.
- Migration plan and rollout/rollback.
- Observability and operational model.
- Cost model and key assumptions.
- ADRs and risk register.
- Executive summary and 15-minute presentation.

## Level 5 Gate

A credible architect can defend why the design meets business constraints, what it costs, how it fails, how it recovers, what risks remain and how the organisation can operate it. A diagram alone is not sufficient.