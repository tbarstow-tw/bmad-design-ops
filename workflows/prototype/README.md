# Prototype Workflow

**Type:** Interactive
**Primary Agent:** Kit (Prototype Builder)
**Primary User:** Designers
**Version:** 2.0.0
**Method:** Data-Driven Atomic Construction

## Purpose

Transform a Figma frame into a pixel-perfect, interactive, deployed prototype using **data-driven atomic construction**.

## Philosophy

This workflow treats Figma as a **data source**, not a **visual reference**. Every value in the generated code comes directly from Figma data—never from visual estimation.

### Core Principles

1. **Never estimate** - Every value (color, spacing, typography) comes from Figma data
2. **Assets first** - Download ALL icons AND images before writing any code
3. **Tokens before components** - Extract design tokens before building anything
4. **Bottom-up building** - Build atoms → molecules → organisms → page
5. **Verify incrementally** - Each component verified before composing into larger structures
6. **Traceability** - Every value has a Figma node source documented
7. **Ask about interactions** - NEVER assume behaviors; always ask the user what they want

## Flow

### Phase 1: Setup & Extraction
1. Designer provides Figma URL
2. Fetch design context via Figma MCP → store in `.figma-context/`
3. **Extract ALL design tokens** (colors, typography, spacing, effects)
4. **Download ALL assets** (icons AND images) upfront

### Phase 2: Analysis & Planning
5. **Create component inventory** (atoms → molecules → organisms)
6. Identify interactive elements from Figma analysis
7. **USER INTERACTION INTERVIEW** (MANDATORY)
   - Ask which elements need to be functional
   - Ask what behavior each element should have
   - Ask about interactions NOT visible in the design
   - Confirm understanding before proceeding
8. Ask framework/styling preferences

### Phase 3: Atomic Construction
9. **Build atoms** with exact Figma values → verify each
10. **Build molecules** using verified atoms → verify each
11. **Build organisms** using verified molecules → verify each
12. **Compose page** using verified organisms

### Phase 4: Verification & Deployment
13. Final composition verification (should find few issues)
14. Deploy to Vercel
15. Return shareable URL

## Key Outputs

- `.figma-context/manifest.json` - Project metadata
- `.figma-context/tokens/` - Extracted design tokens
- `.figma-context/assets/` - ALL icons and images with manifest
- `.figma-context/inventory.yaml` - Component inventory with build order
- `.figma-context/frames/{nodeId}.json` - Design context per frame
- `src/components/` - Atomic component structure
- `src/tokens/` - Token exports for code
- Deployed Vercel URL

## What's Different (v2.0)

### Before (v1.x)
- Built pages top-down
- Extracted assets on-demand during coding
- Estimated values by looking at screenshots
- Found many issues in final critique loop
- Often recreated icons by hand

### After (v2.0)
- Build components bottom-up (atoms → molecules → organisms)
- Extract ALL assets upfront before any code
- Use exact Figma data for every value
- Verify each component before using in larger structures
- Final critique only checks composition, not component styling
- NEVER recreate any visual asset

## Anti-Patterns (NEVER DO)

1. **Visual estimation** - Never approximate colors, spacing, or typography
2. **Top-down building** - Never build entire pages at once
3. **On-demand assets** - Never download assets as you encounter them
4. **Reactive verification** - Never wait until the end to verify
5. **Asset recreation** - NEVER recreate icons or images by hand
6. **Assumed interactions** - NEVER guess what clicking a button should do; always ask the user

## Tasks Used

- `figma-context-fetch` - Retrieve and cache Figma design data
- `figma-token-extract` - Extract design tokens from Figma
- `figma-asset-extract` - Download all visual assets
- `vercel-deploy` - Deploy to Vercel

## Usage

```
/bmad:design-ops:workflows:prototype
```

Or via agent:
```
/bmad:design-ops:agents:prototype-builder
[P] Prototype
```
