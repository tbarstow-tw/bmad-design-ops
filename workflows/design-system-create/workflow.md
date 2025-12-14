---
name: design-system-create
title: Create Design System from Figma
module: design-ops
agent: design-system-architect
version: 1.0.0
---

# Design System Create Workflow

Audit existing Figma files to extract an implicit design system, converting it into documented, exportable design tokens.

## Overview

Most Figma files have an implicit design system - repeated colors, consistent typography, common spacing values. This workflow:
1. Audits one or more Figma files
2. Extracts patterns (colors, typography, spacing, effects)
3. Identifies inconsistencies and near-duplicates
4. Generates organized, named design tokens
5. Creates documentation

## Workflow Steps

```yaml
steps:
  - id: step-01-provide-files
    file: steps/step-01-provide-files.md
    description: Collect Figma file URLs to audit

  - id: step-02-fetch-all-context
    file: steps/step-02-fetch-all-context.md
    description: Fetch design context from all files/frames

  - id: step-03-analyze-patterns
    file: steps/step-03-analyze-patterns.md
    description: Analyze for design patterns and inconsistencies

  - id: step-04-review-findings
    file: steps/step-04-review-findings.md
    description: Present audit findings for review

  - id: step-05-name-tokens
    file: steps/step-05-name-tokens.md
    description: Collaborate on token naming

  - id: step-06-generate-tokens
    file: steps/step-06-generate-tokens.md
    description: Generate token files

  - id: step-07-generate-docs
    file: steps/step-07-generate-docs.md
    description: Generate design system documentation
```

## Prerequisites

- Figma MCP configured
- At least one Figma file URL with designs to audit

## Output

- `design-tokens.json` - Tokens in standard JSON format
- `design-tokens.css` - CSS custom properties
- `DESIGN_SYSTEM.md` - Human-readable documentation
- Audit report with inconsistency findings

## Usage

```
/bmad:design-ops:workflows:design-system-create
```
