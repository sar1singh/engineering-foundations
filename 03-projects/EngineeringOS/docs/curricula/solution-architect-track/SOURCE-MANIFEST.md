# Source Manifest — Solution Architect Track ZIP

**Source artifact:** `EngineeringOS-Solution-Architect-Track.zip`
**SHA-256:** `9fb2a455a114c1ed3734a9494478d702bb012cefb9ac41b970c70d01c3906049`
**Size on disk:** 23,408 bytes
**Original location:** `C:/Users/sar1s/Downloads/EngineeringOS-Solution-Architect-Track.zip`
**Preserved at:** `03-projects/EngineeringOS/docs/curricula/solution-architect-track/source/EngineeringOS-Solution-Architect-Track.zip`
**Preservation rule:** the archive is an immutable source artifact. Do not edit, re-zip, or overwrite it. If a new version is created, keep it under a new filename and update this manifest with its SHA-256.

## Archive inventory (13 files, 43,963 bytes uncompressed)

| # | Path in archive | Size (bytes) | Purpose | Integration status |
|---|---|---|---|---|
| 1 | `README.md` | 4,686 | Track purpose, five-level summary, completion rule, integration contract, career context | **Adapted** into track `README.md`; original retained in `source/` |
| 2 | `levels/LEVEL-1-FOUNDATIONS.md` | 5,834 | L1: architecture foundations, networking, Linux/runtime, backend, data, cloud + L1 gate | **Adapted/expanded** into `LEVEL-1-FOUNDATIONS.md` with per-module schema |
| 3 | `levels/LEVEL-2-DISTRIBUTED-SYSTEMS.md` | 3,742 | L2: boundaries, communication, reliability, data at scale, security/observability + L2 gate | **Adapted/expanded** into `LEVEL-2-DISTRIBUTED-SYSTEMS.md` |
| 4 | `levels/LEVEL-3-HIGH-LEVEL-DESIGN.md` | 3,325 | L3: requirements/capacity, patterns, case studies, governance + L3 gate | **Adapted/expanded** into `LEVEL-3-HIGH-LEVEL-DESIGN.md` |
| 5 | `levels/LEVEL-4-AWS-SOLUTION-ARCHITECTURE.md` | 6,143 | L4: global infra/IAM, VPC, compute/storage, databases/caching, messaging/workflows, security/ops, IaC + capstone | **Adapted/expanded** into `LEVEL-4-AWS-SOLUTION-ARCHITECTURE.md`; lab detail moved to `AWS-LAB-CATALOG.md` |
| 6 | `levels/LEVEL-5-ADVANCED-ENTERPRISE-ARCHITECTURE.md` | 4,448 | L5: HA/DR, org governance, security architecture, migration, cost/performance, leadership + final capstone | **Adapted/expanded** into `LEVEL-5-ADVANCED-ENTERPRISE-ARCHITECTURE.md` |
| 7 | `AWS-LAB-CATALOG.md` | 2,734 | 12-lab index, lab folder template, pre/post checklists, cost/safety warning | **Expanded** into `AWS-LAB-CATALOG.md` with per-lab 18-part template and app lab cross-references |
| 8 | `LEARNING-RESOURCES.md` | 2,039 | Free/official resource list and usage method | **Verified and extended** into `LEARNING-RESOURCES.md` |
| 9 | `PROJECT-ASSIGNMENTS.md` | 1,995 | Four progressive projects + portfolio quality bar | **Extended** into `PROJECT-ASSIGNMENTS.md` with scope, milestones, rubric, interview questions |
| 10 | `INTERVIEW-PREPARATION.md` | 2,300 | Answer structure, question bank by level, weekly drill | **Extended** into `INTERVIEW-QUESTION-BANK.md` with scoring and follow-ups |
| 11 | `PROGRESS-TRACKER.md` | 1,109 | Level status, 0–3 evidence scoring, weekly log | **Extended** into `PROGRESS-TRACKER.md` with the track's 28 topic rows and app progress mapping |
| 12 | `DISCUSSION-AND-DECISIONS.md` | 3,926 | Preserved reasoning, agreed integration approach, prior GitHub 403 limitation | **Merged** into `DECISIONS-AND-DISCUSSION.md`; the 403 limitation is resolved and recorded as historical |
| 13 | `WEEKLY-EXECUTION-PLAN.md` | 1,682 | Weekly execution rhythm | **Merged** into `LEARNING_PATH.md` (weekly cadence + gates) |

## Extraction and inspection record

- Extracted to a scratch directory outside the repository.
- All 13 files were read in full before any integration decision.
- The archive was inspected for hidden paths, symlinks, and absolute paths: none present. The only directory entry is the top-level `EngineeringOS-Solution-Architect-Track/`.
- The ZIP was copied byte-for-byte into `source/` and its SHA-256 recorded above. Verify with:

```bash
sha256sum 03-projects/EngineeringOS/docs/curricula/solution-architect-track/source/EngineeringOS-Solution-Architect-Track.zip
```

Expected: `9fb2a455a114c1ed3734a9494478d702bb012cefb9ac41b970c70d01c3906049`

## Integration rules applied

1. The ZIP remains the authoring source; the track docs are derived, editable working copies.
2. No ZIP file was deleted, renamed, or rewritten.
3. Curriculum sequencing stays in Markdown; application behaviour is driven by structured TypeScript data.
4. Existing Master Syllabus topic IDs are reused where coverage exists; new topic IDs are only proposed for genuinely missing coverage.
5. Where the ZIP said "proposed", the decision was made and recorded in `DECISIONS-AND-DISCUSSION.md`.

## Known source limitations

- The ZIP defines six modules in L1, five in L2, four in L3, seven in L4, and six in L5, but does not assign stable topic IDs, prerequisites, or per-topic time estimates.
- The AWS lab catalogue lists 12 labs at summary level; it does not contain the full step/evidence/cleanup detail required for execution.
- The ZIP does not include a seven-day starter plan or a diagnostic.
- The ZIP's `DISCUSSION-AND-DECISIONS.md` records a GitHub write failure (HTTP 403). That was a transient integration limitation at the time of writing and is no longer accurate; it is retained as historical context only.