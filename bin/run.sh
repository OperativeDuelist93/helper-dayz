#!/usr/bin/env bash
set -euo pipefail

BUILD="g5mw-0fed93"
TOPICS=("auto-loot" "map-markers" "survival-tools")

case "${1:-}" in
  --list|-l) printf '%s\n' "${TOPICS[@]}" ;;
  --build|-b) printf '%s\n' "$BUILD" ;;
  *) printf 'usage: %s {--list|--build}\n' "$(basename "$0")" >&2; exit 64 ;;
esac
