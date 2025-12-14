---
stepNumber: 3
previousStep: step-02-load-mapping.md
nextStep: step-04-detect-changes.md
---

# Step 3: Fetch Source State

## Goal

Fetch current state from the source (Figma or code depending on direction).

## Instructions

---

**Atlas:** Fetching current component states...

---

## Figma → Code: Fetch Figma Components

For each mapped component, fetch Figma state:

```yaml
task: figma-context-fetch
inputs:
  figma_url: "https://figma.com/design/{fileKey}?node-id={componentNodeId}"
  output_dir: .figma-context/components/
```

Extract for each component:
- Visual styling (colors, typography, spacing)
- Structure (layers, hierarchy)
- Variants (if component set)
- Current property values

```yaml
figma_components:
  - componentKey: "abc123:456"
    name: "Button/Primary"
    variants:
      - name: "Default"
        fills: [{ type: "SOLID", color: "#2563EB" }]
        typography: { fontSize: 14, fontWeight: 500 }
        padding: { top: 12, right: 24, bottom: 12, left: 24 }
        borderRadius: 8
      - name: "Hover"
        fills: [{ type: "SOLID", color: "#1D4ED8" }]
    lastModified: "{timestamp}"
```

## Code → Figma: Analyze Code Components

For each mapped component, analyze the code file:

```yaml
code_components:
  - codePath: "src/components/Button/Primary.tsx"
    name: "Button/Primary"
    framework: "react"
    styling:
      backgroundColor: "var(--color-primary)"  # #2563EB
      fontSize: "14px"
      fontWeight: 500
      padding: "12px 24px"
      borderRadius: "8px"
    variants:
      - name: "default"
        className: ""
      - name: "hover"
        className: "hover:bg-blue-700"
    props:
      - name: "variant"
        type: "string"
        options: ["primary", "secondary", "ghost"]
      - name: "size"
        type: "string"
        options: ["sm", "md", "lg"]
```

## Bidirectional: Fetch Both

Fetch both Figma and code states for comparison.

## Progress Updates

---

**Atlas:** Fetching component states...

**Figma:** {figmaProgress}/{total}
- [x] Button/Primary
- [x] Input/Text
- [ ] Card/Default

**Code:** {codeProgress}/{total}
- [x] Button/Primary.tsx analyzed
- [x] Input/Text.tsx analyzed
- [ ] Card/index.tsx analyzing...

---

## Handle Fetch Errors

If a component can't be fetched:

---

**Atlas:** Couldn't fetch one component:

**Component:** Button/Secondary
**Error:** Figma node not found (may have been deleted)

**Options:**
1. **Skip this component** - Continue without it
2. **Update mapping** - Provide new Figma node ID
3. **Remove from mapping** - Delete this mapping

---

## Fetch Complete

---

**Atlas:** Got all component states!

**Fetched from {source}:** {count} components

Ready to detect changes.

---

## Output

```yaml
fetch_complete: true
source_state:
  figma: {component data if direction includes figma}
  code: {component data if direction includes code}
stats:
  components_fetched: {count}
  fetch_errors: {count}
```

## Proceed

Proceed to Step 4 to detect changes.
