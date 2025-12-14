---
name: component-sync
title: Sync Components Between Figma and Code
module: design-ops
agent: design-system-architect
version: 1.0.0
---

# Component Sync Workflow

Bidirectional synchronization between Figma components and code components.

## Overview

Keep your Figma components and code components in harmony:
- **Figma → Code:** Update code components when Figma designs change
- **Code → Figma:** Push code changes back to Figma components

This workflow maintains a mapping between Figma component keys and code file paths.

## Workflow Steps

```yaml
steps:
  - id: step-01-choose-direction
    file: steps/step-01-choose-direction.md
    description: Select sync direction

  - id: step-02-load-mapping
    file: steps/step-02-load-mapping.md
    description: Load or create component mapping

  - id: step-03-fetch-source
    file: steps/step-03-fetch-source.md
    description: Fetch current state from source

  - id: step-04-detect-changes
    file: steps/step-04-detect-changes.md
    description: Identify component changes

  - id: step-05-preview-changes
    file: steps/step-05-preview-changes.md
    description: Preview proposed changes

  - id: step-06-apply-changes
    file: steps/step-06-apply-changes.md
    description: Execute sync in chosen direction

  - id: step-07-update-mapping
    file: steps/step-07-update-mapping.md
    description: Update mapping and generate report
```

## Prerequisites

- Figma MCP configured
- figma-svc-bridge MCP (for Code → Figma)
- Code components in supported framework (React, Vue, etc.)
- Component mapping file (or will create one)

## Output

- Updated code components (Figma → Code direction)
- Updated Figma components via figma-svc-bridge (Code → Figma direction)
- Updated component mapping file
- Sync report

## Usage

```
/bmad:design-ops:workflows:component-sync
```
