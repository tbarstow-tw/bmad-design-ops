# Design System Maintain Workflow

**Type:** Interactive
**Primary Agent:** Atlas (Design System Architect)
**Primary User:** Design System maintainers

## Purpose

Detect drift between Figma designs and existing design tokens/code, then guide resolution of inconsistencies.

## Flow

1. Load existing design tokens (from previous create or manual setup)
2. Fetch current Figma design context
3. Compare Figma state vs token definitions
4. Identify drift:
   - New values in Figma not in tokens
   - Changed values (Figma differs from token)
   - Unused tokens (in code but not in Figma)
   - Naming mismatches
5. Present findings with recommendations
6. For each drift, designer chooses resolution:
   - Update token (Figma is truth)
   - Update Figma (code is truth)
   - Flag for team discussion
7. Execute approved changes
8. Generate sync report

## Key Outputs

- Updated design tokens (if Figma is truth)
- Figma updates via figma-svc-bridge (if code is truth)
- Drift report with resolutions applied

## Tasks Used

- `figma-context-fetch` - Get current Figma state
- `diff-figma-code` - Compare states
- figma-svc-bridge MCP (if updating Figma)

---

_Workflow implementation pending (Phase 3)_
