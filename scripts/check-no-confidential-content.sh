#!/usr/bin/env bash
# Fails the build if confidential employer/client material appears in public paths.
# History is not rewritten; this guard prevents re-addition going forward.
set -euo pipefail

PATTERN='cox automotive|epam|going green|niyo|mediaagility|b1-raw-references'
PATHS=(04-portfolio apps 03-projects/EngineeringOS/src README.md)
# Audit/control docs are allowed to name the finding; published content is not.
ALLOW=(':!docs/phase0' ':!00-control')

hits=$(git grep -n -i -E "$PATTERN" -- "${PATHS[@]}" "${ALLOW[@]}" || true)

if [ -n "$hits" ]; then
  echo "Confidentiality guard: potential confidential content found:" >&2
  echo "$hits" >&2
  exit 1
fi

echo "Confidentiality guard: clean"
