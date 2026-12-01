#!/bin/bash
# Setup script for local development
# Clones or updates repos for local testing

set -e

PEDANTIGO_DIR="pedantigo"
PEDANTIGO_REPO="https://github.com/Pedantigo/pedantigo.git"

BENCHMARKS_DIR="pedantigo-benchmarks"
BENCHMARKS_REPO="https://github.com/Pedantigo/pedantigo-benchmarks.git"

# Mirror the GitHub Actions deploy workflow, which always does a fresh
# `git clone --depth 1` of each repo: force the local clone to exactly the latest
# main (fetch + hard reset) instead of `git pull`, which fails on a dirty or
# non-fast-forward clone (e.g. after an upstream amend/force-push). These clones
# are gitignored and disposable. Fetching from the URL (not `origin`) keeps this
# correct even if an old clone still points at a pre-rename remote.
refresh_clone() {
    local dir="$1" repo="$2"
    if [ -d "$dir/.git" ]; then
        echo "Refreshing $dir to latest main (force)..."
    else
        echo "Cloning $dir..."
        rm -rf "$dir"
        git init -q "$dir"
    fi
    git -C "$dir" fetch --force --depth 1 "$repo" main
    git -C "$dir" reset -q --hard FETCH_HEAD
    git -C "$dir" clean -ffdxq
}

refresh_clone "$PEDANTIGO_DIR" "$PEDANTIGO_REPO"
refresh_clone "$BENCHMARKS_DIR" "$BENCHMARKS_REPO"

# Copy benchmark report to current docs only
# (versioned docs have their own placeholder benchmarks.md)
cp "$BENCHMARKS_DIR/BENCHMARK.md" "$PEDANTIGO_DIR/docs/benchmarks.md" || echo "Note: No BENCHMARK.md found yet"

# Copy changelog (maintained in pedantigo-docs, not in pedantigo repo)
cp "changelog.md" "$PEDANTIGO_DIR/docs/changelog.md" || echo "Note: No changelog.md found"

echo "Done! Run 'npm start' to start the dev server."