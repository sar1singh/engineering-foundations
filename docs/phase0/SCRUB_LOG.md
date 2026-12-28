# Content Scrub Log — 2026-12-27

Purpose: remove employer/client/internal-assessment material from the public working tree without rewriting history. History is public and is not altered.

## Preserved outside the repository

Local copies were moved (not deleted) to:

`C:/Users/sar1s/secure-engineering-foundations/`

- `00-control-confidential/` — 11 control documents
- `lab-hub/DAILY_JOURNAL.md` — 1,051-line private journal
- `internal-track-accelerator/` — quarantined study app (source only; `node_modules`/`/.next` not moved)

Phase 1 privacy backup outside the repository:

`C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/`

- `resume.pdf` and `Sarwan_Singh_Software_Architect_Resume.pdf` (identical 475,193-byte PDFs)
- Four legacy client-named project images (private manifest `C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/MANIFEST.txt`)
- The Shiplink case-study markdown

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
| Root/public resume PDFs | Confidential employer/client text; removed from public worktree after private backup; `/resume` no longer links the public PDF |
| Four legacy client-named project images | Client-named legacy images; removed from public worktree after private backup; not linked |
| Shiplink case-study markdown | Internal/client case-study markdown; removed from public worktree after private backup; not linked |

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
- `bash scripts/check-privacy.sh` → clean. The privacy gate adds PDF text extraction with `pdftotext`, filename scanning for confidential/legacy names, and image metadata review (`file`) plus a manual image-content/EXIF/screenshot review requirement.
- CI runs the privacy gate and installs `poppler-utils` for PDF text extraction. Git history is not rewritten.

## What this does not do

- It does not remove the content from public Git history. That requires a history rewrite, which is explicitly out of scope.
- It does not change repository visibility. That is a founder decision with public-portfolio consequences.
