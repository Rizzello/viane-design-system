# SPDX-License-Identifier: MIT
FROM node:24-bookworm-slim

ENV PNPM_HOME=/pnpm
ENV PATH=${PNPM_HOME}:${PATH}

RUN corepack enable \
    && corepack prepare pnpm@11.25.0 --activate \
    && mkdir -p /pnpm/store \
      /workspace/node_modules \
      /workspace/apps/docs/node_modules \
      /workspace/apps/slidev-showcase/node_modules \
      /workspace/packages/core/node_modules \
      /workspace/packages/astro/node_modules \
      /workspace/packages/slidev-theme/node_modules \
    && chown -R node:node /pnpm /workspace

WORKDIR /workspace
USER node
