# Task: diff-figma-code

Compare the current Figma design state against the cached design context or generated code to identify changes.

## Purpose

This task enables bidirectional sync by:
1. Detecting what changed in the prototype code vs original Figma
2. Detecting what changed in Figma vs the cached context
3. Generating a structured diff for review and action

## Input

- `project_path` (required): Path to prototype project with `.figma-context/`
- `direction` (required): "code-to-figma" | "figma-to-code"
- `figma_url` (optional): If checking against current Figma state

## Output

- Structured diff showing changes by category
- Actionable items for sync

## Execution

```xml
<task>
  <name>diff-figma-code</name>

  <instructions>
    You are executing the diff-figma-code task. Follow these steps:

    ## Step 1: Load Cached Context

    Read the original design context from:
    ```
    {project_path}/.figma-context/manifest.json
    {project_path}/.figma-context/frames/{nodeId}.json
    ```

    Extract the original:
    - Colors (fills, strokes)
    - Text content
    - Typography styles
    - Spacing/layout values
    - Component structure

    ## Step 2: Get Comparison Target

    ### If direction = "code-to-figma":
    Analyze the generated code in `{project_path}/src/`:
    - Extract color values from CSS/Tailwind
    - Extract text content from JSX/HTML
    - Extract typography from styles
    - Map back to original node IDs using comments or data attributes

    ### If direction = "figma-to-code":
    Fetch current Figma state:
    ```
    mcp__figma__get_design_context
      fileKey: {from manifest}
      nodeId: {from manifest}
    ```

    ## Step 3: Compare Values

    For each category, compare original vs current:

    ### Colors
    ```yaml
    colors:
      - nodeId: "123:456"
        property: "fill"
        original: "#3B82F6"
        current: "#2563EB"
        changed: true
    ```

    ### Text Content
    ```yaml
    text:
      - nodeId: "123:457"
        original: "Submit"
        current: "Send Now"
        changed: true
    ```

    ### Typography
    ```yaml
    typography:
      - nodeId: "123:458"
        property: "fontSize"
        original: "16px"
        current: "14px"
        changed: true
    ```

    ### Layout
    ```yaml
    layout:
      - nodeId: "123:459"
        property: "padding"
        original: "16px"
        current: "24px"
        changed: true
    ```

    ## Step 4: Categorize Changes

    Group changes by impact:

    **Visual Changes:**
    - Color modifications
    - Typography changes
    - Spacing adjustments

    **Content Changes:**
    - Text updates
    - New/removed elements

    **Structural Changes:**
    - Layout modifications
    - Component hierarchy changes

    ## Step 5: Generate Sync Instructions

    ### For code-to-figma direction:
    Generate figma-svc instructions to update Figma:

    ```json
    {
      "schemaVersion": "1.0",
      "instructions": [
        {
          "action": "setFills",
          "target": { "nodeId": "123:456" },
          "value": [{ "type": "SOLID", "color": { "r": 0.15, "g": 0.39, "b": 0.92 } }]
        },
        {
          "action": "setTextCharacters",
          "target": { "nodeId": "123:457" },
          "value": "Send Now"
        }
      ]
    }
    ```

    ### For figma-to-code direction:
    Generate code update suggestions:

    ```yaml
    codeUpdates:
      - file: "src/components/Button.jsx"
        line: 15
        change: "Update color from #3B82F6 to #2563EB"
      - file: "src/components/Header.jsx"
        line: 8
        change: "Update text from 'Submit' to 'Send Now'"
    ```

    ## Step 6: Return Diff Summary

    ```json
    {
      "success": true,
      "direction": "{direction}",
      "summary": {
        "totalChanges": {count},
        "colorChanges": {count},
        "textChanges": {count},
        "typographyChanges": {count},
        "layoutChanges": {count}
      },
      "changes": {
        // Full change details
      },
      "syncInstructions": {
        // figma-svc instructions or code updates
      }
    }
    ```
  </instructions>

  <example>
    Input:
      project_path: ./my-prototype
      direction: code-to-figma

    Output:
      {
        "success": true,
        "direction": "code-to-figma",
        "summary": {
          "totalChanges": 3,
          "colorChanges": 1,
          "textChanges": 2,
          "typographyChanges": 0,
          "layoutChanges": 0
        },
        "changes": {
          "colors": [...],
          "text": [...]
        },
        "syncInstructions": {
          "schemaVersion": "1.0",
          "instructions": [...]
        }
      }
  </example>
</task>
```

## Dependencies

- `.figma-context/` must exist with cached design data
- Figma MCP (if checking current Figma state)
- figma-svc-bridge (for generating sync instructions)

## Used By

- `sync-to-figma` workflow
- `design-system-maintain` workflow
- `component-sync` workflow
