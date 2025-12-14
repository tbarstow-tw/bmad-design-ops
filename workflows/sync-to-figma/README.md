# Sync to Figma Workflow

**Type:** Action
**Primary Agent:** Sage (Design Ops Orchestrator)
**Primary User:** Designers (after prototype feedback)

## Purpose

Push prototype changes back to the original Figma source file, keeping Figma as the source of truth while incorporating learnings from prototype testing.

## Flow

1. Read `.figma-context/` from prototype project
2. Analyze current code state vs original Figma context
3. Identify differences (colors, text, layout changes)
4. Present diff to designer for approval
5. Execute approved changes via figma-svc-bridge MCP
6. Update `.figma-context/` with new sync timestamp

## Key Outputs

- Updated Figma source file
- Sync report showing what changed
- Updated `.figma-context/manifest.json` with lastSynced

## Tasks Used

- `diff-figma-code` - Compare prototype code to original Figma state
- figma-svc-bridge MCP tools for execution

## Prerequisites

- Prototype must have been created with `prototype` workflow
- `.figma-context/` must exist with original design data
- figma-svc plugin must be running in Figma

---

_Workflow implementation pending (Phase 2)_
