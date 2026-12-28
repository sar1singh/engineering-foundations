# Privacy Gate — Phase 1

Purpose: keep confidential employer/client/internal material out of the public portfolio surface without rewriting Git history.

## Preserved private backup

Before removal from the Phase 1 worktree, these files were copied outside the repository to:

`C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/`

- `resume.pdf` and `Sarwan_Singh_Software_Architect_Resume.pdf` (identical 475,193-byte PDFs)
- Four legacy client-named project images (private manifest `C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/MANIFEST.txt`)
- The Shiplink case-study markdown

The backup is not linked and is not part of the public worktree. It must remain privately controlled.

## Exact public-path files removed/quarantined

- The root/public resume PDFs
- Four legacy client-named project images (private manifest `C:/Users/sar1s/Documents/MyWork/sarwanlabs-private-backup/2026-12-27/MANIFEST.txt`)
- The Shiplink case-study markdown

The `/resume` page no longer links a PDF. It offers a CV on request through the contact page. The contact page keeps GitHub only; domain, email, and LinkedIn links remain disabled until independently verified.

## Process

`scripts/check-privacy.sh` runs:

1. The existing text guard for confidential terms across public paths.
2. PDF text extraction with `pdftotext` when a public PDF is present. If a PDF exists and `pdftotext` is unavailable, CI/local checks fail rather than skipping the check. CI installs `poppler-utils`.
3. Filename scanning for confidential/legacy names across public paths.
4. Image metadata review with `file` for every public image, followed by a human review of content, screenshots, EXIF, and embedded text. Automated metadata is not a substitute for human image review.
5. Fails on any confidential text or filename; prints image metadata for manual review.

Run from the repository root:

```bash
bash scripts/check-privacy.sh
```

The script defaults to the public surface; explicit path arguments are supported for focused tests.

## CI

The `sarwanlabs-ci` guard job installs `poppler-utils` and runs `scripts/check-privacy.sh`. The app job checks static exports and no longer requires `out/resume.pdf`.

## History and links

- Git history is not rewritten. The public history still contains earlier blobs, including the old PDF; that is a separate founder decision.
- No domain, email, or LinkedIn link is published until independently verified.
- The current contact path is GitHub only.

## Manual image checklist

For every public image:

- [ ] No employer/client names, internal dashboards, screenshots, or document content.
- [ ] No EXIF GPS/device/serial data or embedded text.
- [ ] No confidential or personal data.
- [ ] Filename is generic and non-identifying.
- [ ] Alt text is accurate and does not assert unmeasured outcomes.