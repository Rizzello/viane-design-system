---
name: viane-github-actions
description: Maintain Viane's GitHub Actions validation and Pages workflows for the pnpm monorepo.
---

# Viane GitHub Actions

Read both workflows, `package.json`, `playwright.config.mjs`, and `ARCHITECTURE.md` first. Preserve the frozen lockfile, generated-token check, complete build, browser accessibility suite and correct Pages base path. Keep pull-request validation unprivileged and grant deployment permissions only to the deploy job. Never expose secrets to untrusted pull request code. Pin actions to verified full commit SHAs when updating them and keep automation dependencies reviewable. Validate workflow changes and report checks that could not be run locally.
