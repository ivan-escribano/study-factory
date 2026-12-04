#!/usr/bin/env bash
set -euo pipefail

src="$(cd "$(dirname "$0")" && pwd)/skills"
dest="${1:-$HOME/.claude/skills}"
mkdir -p "$dest"

for dir in "$src"/*/; do
  name="$(basename "$dir")"
  if [ -e "$dest/$name" ]; then
    echo "skip   $name (already exists in $dest)"
  else
    cp -r "$dir" "$dest/$name"
    echo "added  $name"
  fi
done

home="${STUDY_HOME:-$HOME/study}"
if [ ! -d "$home" ]; then
  mkdir -p "$home"
  cp "$src/study/templates/README.md" "$src/study/templates/HISTORY.md" "$home/"
  echo "workspace created at $home"
fi
