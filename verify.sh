#!/bin/sh
# verify.sh — the cumulative gate.
#
# Builds first, then measures the build. Measuring a stale `build/` is how a gate reports
# yesterday's tree as today's state, so the build is not optional and its failure is the
# first failure.
#
# Nothing in here launches a browser. The frame budget and the face are the owner's
# instruments (CLAUDE.md § Browser Review); this run prints them as NOT PROVEN rather
# than implying it checked them.
set -e
cd "$(dirname "$0")"

echo "========================================"
echo " Kin no Tori — verify.sh"
echo "========================================"

echo
echo "=== Build ==="
npm run build 2>&1 | tail -4

echo
node tasks/gate.mjs
