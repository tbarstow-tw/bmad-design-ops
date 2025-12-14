# Component Sync Workflow

**Type:** Action
**Primary Agent:** Atlas (Design System Architect) or Sage (Orchestrator)
**Primary User:** Developers, Design System maintainers

## Purpose

Bidirectional synchronization between Figma components and code components, keeping both in harmony.

## Flow

### Figma → Code Direction
1. Identify Figma component changes (new, modified, deleted)
2. Map to corresponding code components
3. Generate/update code component to match Figma
4. Preserve existing logic/behavior, update styling

### Code → Figma Direction
1. Identify code component changes
2. Map to corresponding Figma components
3. Generate figma-svc instructions to update Figma
4. Execute via figma-svc-bridge MCP

## Key Outputs

- Updated code components (Figma → Code)
- Updated Figma components (Code → Figma)
- Sync report showing changes applied

## Component Mapping

Maintains a mapping file:
```json
{
  "components": [
    {
      "figmaComponentKey": "abc123",
      "figmaName": "Button/Primary",
      "codePath": "src/components/Button/Primary.tsx",
      "lastSynced": "2025-12-14T..."
    }
  ]
}
```

## Tasks Used

- `figma-context-fetch` - Get Figma component state
- `diff-figma-code` - Compare component states
- figma-svc-bridge MCP (for Figma updates)

---

_Workflow implementation pending (Phase 3)_
