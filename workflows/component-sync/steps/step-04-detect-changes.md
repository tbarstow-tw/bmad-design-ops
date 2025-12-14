---
stepNumber: 4
previousStep: step-03-fetch-source.md
nextStep: step-05-preview-changes.md
---

# Step 4: Detect Component Changes

## Goal

Compare source and target states to identify what needs to sync.

## Instructions

---

**Atlas:** Comparing component states...

---

## Run Comparison

Use diff-figma-code task:

```yaml
task: diff-figma-code
inputs:
  direction: "{sync_direction}"
  figma_state: {figma_components}
  code_state: {code_components}
  mapping: {component_mapping}
```

## Change Detection by Direction

### Figma → Code Changes

Detect what changed in Figma that needs to update code:

```yaml
figma_to_code_changes:
  - component: "Button/Primary"
    changes:
      - property: "backgroundColor"
        figma_value: "#3B82F6"
        code_value: "#2563EB"
        change_type: "color_update"

      - property: "borderRadius"
        figma_value: "12px"
        code_value: "8px"
        change_type: "style_update"

      - property: "padding"
        figma_value: "14px 28px"
        code_value: "12px 24px"
        change_type: "spacing_update"

  - component: "Input/Text"
    changes:
      - property: "borderColor"
        figma_value: "#D1D5DB"
        code_value: "#E5E7EB"
        change_type: "color_update"

  - component: "Card/Default"
    status: "new_in_figma"
    note: "New component, no code equivalent"
```

### Code → Figma Changes

Detect what changed in code that needs to update Figma:

```yaml
code_to_figma_changes:
  - component: "Button/Primary"
    changes:
      - property: "fills"
        code_value: "#2563EB"
        figma_value: "#3B82F6"
        figma_nodeId: "123:456"
        instruction:
          action: "setFills"
          value: [{ type: "SOLID", color: { r: 0.149, g: 0.388, b: 0.921 }}]

  - component: "Modal/Default"
    status: "new_in_code"
    note: "New component, no Figma equivalent"
```

### Bidirectional Changes

Show changes in both directions:

```yaml
bidirectional:
  conflicts:
    - component: "Button/Primary"
      property: "backgroundColor"
      figma_value: "#3B82F6"
      code_value: "#2563EB"
      figma_modified: "2025-12-12T10:00:00Z"
      code_modified: "2025-12-13T14:00:00Z"
      recommendation: "code_newer"

  figma_only:
    - component: "Badge/New"
      status: "exists_only_in_figma"

  code_only:
    - component: "Tooltip/Default"
      status: "exists_only_in_code"
```

## Change Summary

---

**Atlas:** Change detection complete!

**Components analyzed:** {totalComponents}

| Change Type | Count |
|-------------|-------|
| Style updates | {styleCount} |
| Color updates | {colorCount} |
| Spacing updates | {spacingCount} |
| New components | {newCount} |
| Conflicts | {conflictCount} |

**Total changes:** {totalChanges}

---

## No Changes Case

If everything is in sync:

---

**Atlas:** Everything is in sync!

No differences found between Figma and code components.

**Last synced:** {lastSyncTimestamp}

---

## Output

```yaml
changes_detected: true
changes:
  figma_to_code: {list if applicable}
  code_to_figma: {list if applicable}
  conflicts: {list if bidirectional}
stats:
  total_changes: {count}
  by_type:
    style: {count}
    color: {count}
    spacing: {count}
    new: {count}
```

## Proceed

Proceed to Step 5 to preview changes.
