#!/usr/bin/env bash
# Fails when confidential employer/client material appears in public paths.
# Usage: check-no-confidential-content.sh [path ...]
# With no arguments, scans the public surface. History is not rewritten;
# this guard prevents re-addition going forward.
set -euo pipefail

PATTERN='cox automotive|cox|epam|going green|niyo|mediaagility|b1-raw-references'
DEFAULT_PATHS=(README.md 00-control 04-portfolio apps 03-projects/EngineeringOS/src docs/phase0)
SCAN_PATHS=("$@")
if [ ${#SCAN_PATHS[@]} -eq 0 ]; then
  SCAN_PATHS=("${DEFAULT_PATHS[@]}")
fi

hits=$(grep -RIni -E "$PATTERN" "${SCAN_PATHS[@]}" \
  --exclude-dir=node_modules --exclude-dir=.next --exclude-dir=out --exclude-dir=.git \
  2>/dev/null || true)

if [ -n "$hits" ]; then
  echo "Confidentiality guard: potential confidential content found:" >&2
  echo "$hits" >&2
  exit 1
fi

echo "Confidentiality guard: clean"
