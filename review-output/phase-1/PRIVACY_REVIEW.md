# Privacy Review — Phase 1

Read-only review. No files were deleted, moved, or altered during this review. The private backup outside the worktree was not changed or copied into this package. The review package contains no backup PDF/image contents.

## 1. Automated privacy checks

Command: `bash scripts/check-privacy.sh` from the repository root.

Result: **PASS — `Privacy gate: clean`.**

The gate performs:

1. Text/confidentiality guard across the configured public paths.
2. PDF text extraction with `pdftotext` when a public PDF exists; it fails rather than skipping if `pdftotext` is missing. No public PDFs remain, so the PDF branch is not exercised on the current surface.
3. Filename scanning for confidential/legacy names.
4. Image metadata review via `file` for every public image; it prints metadata for manual review.
5. The existing `check-no-confidential-content.sh` guard.

Result: **Confidentiality guard: clean.**

Supporting evidence:

- `tests/privacy.test.ts` — 3/3 pass, covering clean text/images, a legacy client-image filename failure, and a confidential-text failure.
- `logs/privacy.log` — full gate output.
- No public PDFs remain.
- Six public portrait images remain; no legacy `proj-*` project images and no Shiplink markdown remain in the current worktree.
- CI installs `poppler-utils` and runs the privacy gate; the CI workflow was not run on GitHub.

## 2. Manual checks completed

### Remaining public images

The current worktree contains six public portrait images:

| File | Dimensions | Format | EXIF/GPS |
|---|---:|---|---|
| `04-portfolio/assets/sarwan-cutout.png` | 760×800 | PNG RGBA | none reported |
| `04-portfolio/assets/sarwan-cutout-standing.png` | 760×820 | PNG RGBA | none reported |
| `04-portfolio/assets/sarwan-dp.jpg` | 600×600 | JPEG | none reported |
| `04-portfolio/assets/sarwan-formal.jpg` | 600×620 | JPEG | none reported |
| `04-portfolio/assets/sarwan-navy.jpg` | 600×680 | JPEG | none reported |
| `04-portfolio/assets/sarwan-portrait.jpg` | 800×850 | JPEG | none reported; file comment `Lavc62.28.101` |

Checks completed:

- Listed every PDF/image under the public surface.
- Confirmed **no remaining PDFs**.
- Confirmed no legacy project/client thumbnails and no Shiplink markdown remain.
- Checked dimensions, mode, format, EXIF key count, and GPS presence with Pillow; all six report zero EXIF keys and zero GPS keys.
- Checked `file` metadata; the only notable metadata is the JPEG comment on `sarwan-portrait.jpg`.
- Scanned current public text for email, LinkedIn, domain, and GitHub/URL patterns. The only public contact link is `https://github.com/sar1singh` on `/contact` and `/resume`; there is no email, LinkedIn, or `sarwanlabs.dev` link.
- Confirmed the contact page is GitHub-only; the footer has internal navigation only.
- Privacy text/filename guard is clean.

### Remaining PDFs

- **None** in the current public worktree.
- Therefore no PDF personal/client-content review was required for the current surface. The old public PDFs were removed in the implementation diff and backed up privately before removal.

### Sensitive references

- Current public text contains no client/employer/project names under the privacy patterns.
- The current contact surface does not expose an email, LinkedIn, or domain.
- Historical Git exposure remains separate; see section 4.

## 3. Manual checks still required

- Visual content review of all six portrait images: confirm no client/employer names, internal dashboards, screenshots, document content, or personal data; confirm no embedded text.
- Deeper metadata review if needed: EXIF/GPS/device/serial/software fields beyond the Pillow `getexif` check, and JPEG comment content.
- Human review of the six portraits for visual quality, background, and any incidental sensitive detail.
- Review of the old public Git history/blobs (section 4) as a separate founder/security decision.
- CI/GitHub Actions validation after any push; CI was not run.

No visual/pixel-level validation was performed; the environment’s vision tooling returns HTTP 402. The automated metadata pass is not a substitute for visual content review.

## 4. Known historical Git exposure that remains unresolved

- The old public Git history contains earlier blobs, including the removed resume PDF, legacy project images, and Shiplink case-study markdown.
- No history rewrite, force-push, or history cleanup was performed.
- The current worktree removes those paths from its diff, but existing public history remains exposed until a separate history/security decision is made.
- The private backup outside the worktree was not changed and was not included in this review package.

## Manual checklist status

- [x] Remaining images and filenames inventoried.
- [x] Dimensions/formats/EXIF/GPS metadata checked where accessible.
- [x] Remaining PDF presence checked; none remain.
- [x] Contact details/external links checked; GitHub only.
- [x] Current text/filename privacy guard clean.
- [ ] Visual content review of six portraits (required).
- [ ] Deeper EXIF/GPS/embedded-text review if required (required for certainty).
- [ ] Historical Git exposure decision (separate, unresolved).
- [ ] CI/GitHub Actions validation after push (not run).