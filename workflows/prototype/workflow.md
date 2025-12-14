---
name: prototype
title: Create Interactive Prototype
module: design-ops
agent: prototype-builder
version: 2.0.0
---

# Prototype Workflow

Transform a Figma frame into a pixel-perfect, interactive, deployed prototype using **data-driven atomic construction**.

## Philosophy

This workflow treats Figma as a **data source**, not a **visual reference**. Every value in the generated code comes directly from Figma data—never from visual estimation.

### Core Principles

1. **Never estimate** - Every value (color, spacing, typography) comes from Figma data
2. **Assets first** - Download ALL icons and images before writing any code
3. **Tokens before components** - Extract design tokens before building anything
4. **Bottom-up building** - Build atoms, then molecules, then organisms
5. **Verify incrementally** - Each component verified before composing into larger structures
6. **Traceability** - Every value has a Figma node source documented
7. **Ask about interactions** - NEVER assume behaviors; always interview the user about what they want

## Overview

This workflow guides through:

### Phase 1: Setup & Extraction
1. Get Figma URL and validate access
2. Fetch design context and cache locally
3. **Extract ALL design tokens** (colors, typography, spacing, effects)
4. **Extract ALL assets** (icons AND images) upfront

### Phase 2: Analysis & Planning
5. **Create component inventory** (atoms → molecules → organisms)
6. Identify interactive elements from Figma
7. **USER INTERACTION INTERVIEW** (MANDATORY - ask what behaviors user wants)
8. Choose framework/styling preferences

### Phase 3: Atomic Construction
9. **Build components bottom-up** with exact Figma values
10. **Verify each component** before proceeding
11. Compose verified components into page

### Phase 4: Verification & Deployment
12. Full page visual verification
13. Critique loop (only for layout/composition issues)
14. Deploy to Vercel

## Workflow Steps

```yaml
steps:
  # Phase 1: Setup & Extraction
  - id: step-01-get-figma-url
    file: steps/step-01-get-figma-url.md
    description: Get Figma URL from designer

  - id: step-02-fetch-context
    file: steps/step-02-fetch-context.md
    description: Fetch and cache design context

  - id: step-02b-extract-tokens
    file: steps/step-02b-extract-tokens.md
    description: Extract ALL design tokens (colors, typography, spacing, effects)
    critical: true

  - id: step-02c-extract-assets
    file: steps/step-02c-extract-assets.md
    description: Download ALL assets (icons AND images) upfront
    critical: true

  # Phase 2: Analysis & Planning
  - id: step-03-component-inventory
    file: steps/step-03-component-inventory.md
    description: Create complete component inventory (atoms → molecules → organisms)

  - id: step-03b-analyze-interactions
    file: steps/step-03b-analyze-interactions.md
    description: Identify interactive elements

  - id: step-04-define-interactions
    file: steps/step-04-define-interactions.md
    description: Summarize Figma-extracted interactions

  - id: step-04b-user-interaction-interview
    file: steps/step-04b-user-interaction-interview.md
    description: MANDATORY user interview - ask what behaviors they want
    critical: true
    requires_user_input: true

  - id: step-05-choose-framework
    file: steps/step-05-choose-framework.md
    description: Select framework and styling

  # Phase 3: Atomic Construction
  - id: step-06-generate-code
    file: steps/step-06-generate-code.md
    description: Build components atomically with exact Figma values
    method: atomic-construction

  # Phase 4: Verification & Deployment
  - id: step-07-local-verify
    file: steps/step-07-local-verify.md
    description: Verify prototype locally with Playwright

  - id: step-07b-critique-loop
    file: steps/step-07b-critique-loop.md
    description: Final critique for layout/composition issues only
    agent: design-critic
    model: opus

  - id: step-08-deploy
    file: steps/step-08-deploy.md
    description: Deploy to Vercel
```

## Critical Anti-Patterns (MUST AVOID)

1. **Visual estimation** - Never approximate colors, spacing, or typography by looking at screenshots
2. **Top-down building** - Never build entire pages at once; always atoms → molecules → organisms
3. **On-demand assets** - Never download assets as you encounter them; extract ALL upfront
4. **Reactive verification** - Never wait until the end to verify; verify each component
5. **Recreating assets** - NEVER recreate icons or images by hand; always use exact Figma files
6. **Assumed interactions** - NEVER guess what behaviors the user wants; always ask explicitly

## Prerequisites

- Figma MCP configured and authenticated
- Python 3.x with `uv` or `venv` (for Playwright)
- Vercel CLI installed and authenticated (optional)

## Output

- `.figma-context/` directory with:
  - `manifest.json` - Project metadata
  - `tokens/` - Extracted design tokens
  - `assets/` - ALL icons and images
  - `inventory.yaml` - Component inventory
  - `frames/` - Cached frame data
- Generated prototype code in project directory
- Deployed Vercel URL (if deployment enabled)

## Usage

```
/bmad:design-ops:workflows:prototype
```

Or via agent:
```
/bmad:design-ops:agents:prototype-builder
[P] Prototype
```
