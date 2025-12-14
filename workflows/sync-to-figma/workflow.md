---
name: sync-to-figma
title: Sync Prototype Changes to Figma
module: design-ops
agent: design-ops-orchestrator
version: 1.0.0
---

# Sync to Figma Workflow

Push changes made to a prototype back to the original Figma source file.

## Overview

After getting feedback on a prototype, designers often make tweaks to colors, text, or layout. This workflow:
1. Detects what changed in the prototype code
2. Shows a diff against the original Figma design
3. Lets the designer approve changes to push back
4. Updates Figma via figma-svc-bridge

## Workflow Steps

```yaml
steps:
  - id: step-01-select-project
    file: steps/step-01-select-project.md
    description: Select prototype project to sync

  - id: step-02-detect-changes
    file: steps/step-02-detect-changes.md
    description: Diff code against original Figma context

  - id: step-03-review-changes
    file: steps/step-03-review-changes.md
    description: Present changes for approval

  - id: step-04-execute-sync
    file: steps/step-04-execute-sync.md
    description: Push approved changes to Figma
```

## Prerequisites

- Prototype created with `prototype` workflow (has `.figma-context/`)
- figma-svc-bridge MCP connected
- figma-svc plugin running in Figma
- Figma file open to receive updates

## Output

- Updated Figma source file
- Sync report
- Updated `.figma-context/` with sync timestamp

## Usage

```
/bmad:design-ops:workflows:sync-to-figma
```
