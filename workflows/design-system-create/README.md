# Design System Create Workflow

**Type:** Document + Action
**Primary Agent:** Atlas (Design System Architect)
**Primary User:** Design System maintainers

## Purpose

Audit existing Figma files to extract an implicit design system, converting it into documented, exportable design tokens.

## Flow

1. Designer provides Figma file URL(s) to audit
2. Fetch design context for all frames/pages
3. Analyze for patterns:
   - Colors (fills, strokes)
   - Typography (fonts, sizes, weights, line heights)
   - Spacing (padding, margins, gaps)
   - Effects (shadows, blurs)
4. Group similar values, identify inconsistencies
5. Present audit findings with recommendations
6. Designer approves/adjusts token names
7. Generate design tokens (JSON and/or CSS)
8. Generate documentation

## Key Outputs

- `design-tokens.json` - Tokens in JSON format
- `design-tokens.css` - CSS custom properties
- `DESIGN_SYSTEM.md` - Human-readable documentation
- Audit report with inconsistency findings

## Tasks Used

- `figma-context-fetch` - Retrieve design data
- `design-token-extract` - Parse styles into tokens

---

_Workflow implementation pending (Phase 3)_
