# Content Scrub Log — 2026-12-27

Purpose: remove employer/client/internal-assessment material from the public working tree without rewriting history. History is public and is not altered.

## Preserved outside the repository

Local copies were moved (not deleted) to:

`C:/Users/sar1s/secure-engineering-foundations/`

- `00-control-confidential/` — 11 control documents
- `lab-hub/DAILY_JOURNAL.md` — 1,051-line private journal
- `internal-track-accelerator/` — quarantined study app (source only; `node_modules`/`/.next` not moved)

## Removed from the public tree

| Path | Reason |
|---|---|
| `00-control/B1_MASTER_EXECUTION_PROMPT.md` | Internal-track execution prompt and role material |
| `00-control/B1_CASE_STUDY_PLAYBOOK.md` | Internal case-study method tied to a client engagement |
| `00-control/B1_ARCHITECT_ASSESSMENT_BLUEPRINT.md` | Internal assessment blueprint |
| `00-control/B1_HLD_ROADMAP_AND_TOPICS.md` | Internal-track roadmap and client scenario content |
| `00-control/B1_TOP25_JARGON_CHEATSHEET.md` | Internal-track branded sheet; generic content superseded by the three generic cheatsheets |
| `00-control/<client>_REALITY_CAPTURE_TEMPLATE.md` | Client-metric capture template |
| `00-control/GOING_GREEN_RESOLVED_REFERENCE.md` | Internal assessment scenario reference |
| `00-control/MASTER_ARCHITECT_SYLLABUS.md` | Reference vault containing client baselines and internal framework |
| `00-control/PLAN_4_MONTH.md` | Paused internal-track roadmap with compensation details |
| `00-control/STAGE2_STAGE3_SCALING.md` | Negotiation script and compensation details |
| `00-control/STATE.md` | Live status containing internal/compensation detail |
| `00-control/master-roadmap/MASTER_INDEX.md` | Index of the removed documents |
| `04-portfolio/lab-hub/content/DAILY_JOURNAL.md` | Private journal copied from `lifeos-hq` |
| `apps/internal-track-accelerator/` | Quarantined study app containing client/SAD-style content; not needed by the public portfolio or EngineeringOS |
| `04-portfolio/_archive/legacy-static/` | Old portfolio archive with employer/client names in its bio and project entries |

## Redacted (file kept)

| Path | Change |
|---|---|
| `README.md` | Removed salary bands and internal-track status detail; updated the control-file table and repo structure |
| `00-control/AWS_PLATFORM_BASELINE.md` | Replaced internal-track status row and named examples with generic wording |
| `00-control/DESIGN_PATTERNS_AND_DIAGRAMS_CHEATSHEET.md` | Removed link to the deleted jargon sheet |
| `00-control/GENAI_ARCHITECT_2026_CHEATSHEET.md` | Removed salary range from the header |
| `00-control/CLOUD_INFRA_AND_DISTRIBUTED_CHEATSHEET.md` | Removed salary range from the header |
| `04-portfolio/PORTFOLIO_REDESIGN_SPEC.md` | Removed employer names from the credentials line; removed links to deleted docs; anonymized the NDA ban |
| `04-portfolio/lab-hub/README.md` | Removed the private-journal source note |
| `04-portfolio/lab-hub/` (application) | Retired 2026-12-27 to a secure backup outside the public repo; replaced by `04-portfolio/sarwanlabs/` (no confidential content) |
| `docs/phase0/AUDIT_AND_SPEC.md` | Updated portfolio inventory to reflect the journal removal |

## Verification

- `git grep` for the configured confidential terms across tracked public paths: expected zero. The audit/spec and scrub log record the finding without names; the raw reference folder is untracked, git-ignored, and kept outside the repository.
- A CI/pre-commit guard now blocks new matches in `04-portfolio`, `apps`, `03-projects/EngineeringOS/src`, and `README.md`.

## What this does not do

- It does not remove the content from public Git history. That requires a history rewrite, which is explicitly out of scope.
- It does not change repository visibility. That is a founder decision with public-portfolio consequences.
