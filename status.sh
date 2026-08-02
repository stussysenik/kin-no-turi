#!/bin/sh
# status.sh — the board.
#
# One line, because the board is a derivation and `tasks/board.mjs` is the derivation. A
# wave list written twice is a wave list that drifts, which is exactly what this script
# would become if it printed anything itself.
cd "$(dirname "$0")" || exit 1
exec node tasks/board.mjs
