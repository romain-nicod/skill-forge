# AGENTS.md — skill-forge

> ⚙️ Règles de travail communes à tout ce dossier : `~/Documents/Claude/CLAUDE.md`.

> **La mémoire du projet vit dans le vault**, pas ici :
> `~/Documents/Claude/ObsiClaud/ai-gmented/`
> Ce fichier ne porte que les règles de travail sur ce dépôt.

## Branches and production

- Base every pull request on `main`. Until site issue #416 is closed, `main`
  lags `codex/us-127-v2-identity` (PR #7), the branch production was vendored
  from; after #416, `main` is the only branch.
- Production is the AI-GMENTED.pm site's copy in `vendor/skill-forge/`
  (site ADR 0013): a merge here deploys nothing. This repository has no
  deployment workflow; do not add one.
