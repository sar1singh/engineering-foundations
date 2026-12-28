#!/usr/bin/env bash
# Privacy gate: text guard, PDF text extraction, filename scan, and image review.
# Usage: check-privacy.sh [path ...]
# With no arguments, scans the public surface. History is not rewritten.
set -euo pipefail

PATTERN='cox automotive|cox|epam|going green|niyo|mediaagility|b1-raw-references'
FILENAME_RE='(cox automotive|cox|epam|going green|niyo|mediaagility|b1-raw-references)'
SCRIPT_DIR=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
REPO_ROOT=$(cd -- "$SCRIPT_DIR/.." && pwd)
DEFAULT_PATHS=("$REPO_ROOT/README.md" "$REPO_ROOT/00-control" "$REPO_ROOT/04-portfolio" "$REPO_ROOT/apps" "$REPO_ROOT/03-projects/EngineeringOS/src" "$REPO_ROOT/docs/phase0")
SCAN_PATHS=("$@")
if [ ${#SCAN_PATHS[@]} -eq 0 ]; then
  SCAN_PATHS=("${DEFAULT_PATHS[@]}")
fi

find_files() {
  find "${SCAN_PATHS[@]}" \
    -type f \
    ! -path '*/node_modules/*' \
    ! -path '*/.next/*' \
    ! -path '*/out/*' \
    ! -path '*/.git/*' \
    -print0 2>/dev/null
}

filename_hits=$(
  while IFS= read -r -d '' file; do
    base=$(basename "$file")
    if printf '%s\n' "$base" | grep -Eiq "$FILENAME_RE"; then
      printf '%s\n' "$file"
    fi
  done < <(find_files)
)

if [ -n "$filename_hits" ]; then
  echo "Privacy gate: confidential/legacy filename found:" >&2
  printf '%s\n' "$filename_hits" >&2
  exit 1
fi

pdf_files=()
while IFS= read -r -d '' file; do
  case "${file,,}" in
    *.pdf) pdf_files+=("$file") ;;
  esac
done < <(find_files)

if [ ${#pdf_files[@]} -gt 0 ]; then
  if ! command -v pdftotext >/dev/null 2>&1; then
    echo "Privacy gate: pdftotext is required for PDF text extraction (install poppler-utils)." >&2
    exit 1
  fi
  for pdf in "${pdf_files[@]}"; do
    text=$(pdftotext "$pdf" - 2>/dev/null || true)
    hits=$(printf '%s\n' "$text" | grep -IniE "$PATTERN" || true)
    if [ -n "$hits" ]; then
      echo "Privacy gate: confidential text found in PDF: $pdf" >&2
      printf '%s\n' "$hits" >&2
      exit 1
    fi
  done
fi

image_files=()
while IFS= read -r -d '' file; do
  case "${file,,}" in
    *.png|*.jpg|*.jpeg|*.gif|*.webp|*.svg|*.avif) image_files+=("$file") ;;
  esac
done < <(find_files)

if [ ${#image_files[@]} -gt 0 ]; then
  echo "Privacy gate: image files found. Review each for names, screenshots, EXIF, and embedded text."
  for image in "${image_files[@]}"; do
    file "$image"
  done
fi

bash "$SCRIPT_DIR/check-no-confidential-content.sh" "${SCAN_PATHS[@]}"
echo "Privacy gate: clean"