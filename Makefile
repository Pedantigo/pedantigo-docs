# Pedantigo Docs Makefile
# Usage: make check      # Pre-commit validation: typecheck + full build
#        make typecheck  # TypeScript type-check only (fast)
#        make build      # Full Docusaurus production build
#        make install    # Install dependencies from lockfile
#        make serve      # Serve the built site locally

.PHONY: install setup typecheck build check serve clean help

# Fetch the docs content the site is built from. docusaurus.config.ts reads
# pedantigo/docs, which CI gets from a fresh clone of pedantigo (+ benchmarks);
# this does the same, always forced to the latest main. Needs network.
setup:
	./setup.sh

# Install dependencies exactly from package-lock.json (forced)
install:
	npm ci

# Auto-install when node_modules is missing or older than the lockfile. Without
# this, tsc/docusaurus run against an empty tree and emit dozens of misleading
# errors (TS2307 "Cannot find module", TS6053 for @docusaurus/tsconfig, TS17004
# for JSX) that all stem from the missing install.
node_modules: package-lock.json
	npm ci
	@touch node_modules

# Fast TypeScript type-check (no emit) — catches config/component type errors
typecheck: node_modules
	@# --noEmit is explicit on purpose: if tsc ever falls back to its default
	@# config it would otherwise write .js files next to the .ts/.tsx sources,
	@# and webpack resolves .js before .tsx, silently shadowing the real code.
	npx tsc --noEmit

# Full production build — also catches broken MDX, links, and config.
# Same as the CI deploy workflow: content cloned first, then `npm run build`.
build: setup node_modules
	npm run build

# Full compile validation used by pre-commit: typecheck, then a full build
check: typecheck build
	@echo "All docs checks passed."

serve:
	npm run serve

clean:
	npm run clear

help:
	@echo "Pedantigo Docs"
	@echo ""
	@echo "  make install     Install dependencies (npm ci)"
	@echo "  make setup       Force-refresh pedantigo + benchmarks content clones"
	@echo "  make typecheck   TypeScript type-check (tsc --noEmit, fast)"
	@echo "  make build       Full Docusaurus build"
	@echo "  make check       typecheck + build (used by pre-commit)"
	@echo "  make serve       Serve the built site"
	@echo "  make clean       Clear Docusaurus cache/build"
