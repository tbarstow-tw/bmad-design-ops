---
name: design-system-maintain
title: Maintain Design System Sync
module: design-ops
agent: design-system-architect
version: 1.0.0
---

# Design System Maintain Workflow

Detect drift between Figma designs and existing design tokens, then guide resolution.

## Overview

Design systems drift over time - Figma gets updated but tokens don't, or vice versa. This workflow:
1. Compares your current design tokens against Figma
2. Identifies what's changed or out of sync
3. Helps you decide which source is truth
4. Applies fixes in either direction
5. Generates a sync report

## Workflow Steps

```yaml
steps:
  - id: step-01-load-tokens
    file: steps/step-01-load-tokens.md
    description: Load existing design token files

  - id: step-02-fetch-figma
    file: steps/step-02-fetch-figma.md
    description: Fetch current Figma state

  - id: step-03-detect-drift
    file: steps/step-03-detect-drift.md
    description: Compare and identify differences

  - id: step-04-review-drift
    file: steps/step-04-review-drift.md
    description: Present drift findings

  - id: step-05-resolve-drift
    file: steps/step-05-resolve-drift.md
    description: Decide resolution for each item

  - id: step-06-apply-changes
    file: steps/step-06-apply-changes.md
    description: Execute approved changes

  - id: step-07-generate-report
    file: steps/step-07-generate-report.md
    description: Create sync report
```

## Prerequisites

- Existing design tokens (`design-tokens.json` or similar)
- Figma MCP configured
- figma-svc-bridge MCP (if syncing to Figma)
- Original Figma file access

## Output

- Updated design tokens (if Figma is source of truth)
- Updated Figma via figma-svc-bridge (if code is source of truth)
- Drift report documenting changes made

## Usage

```
/bmad:design-ops:workflows:design-system-maintain
```
