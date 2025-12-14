---
stepNumber: 2
previousStep: step-01-choose-direction.md
nextStep: step-03-fetch-source.md
---

# Step 2: Load Component Mapping

## Goal

Load or create the mapping between Figma components and code components.

## Instructions

---

**Atlas:** Let me find your component mapping...

---

## Find Existing Mapping

Search for mapping file:
- `.figma-context/component-mapping.json`
- `component-mapping.json`
- `.figma-sync/components.json`

### If Found

---

**Atlas:** Found your component mapping!

**Components tracked:** {componentCount}

| Figma Component | Code File | Last Synced |
|-----------------|-----------|-------------|
| Button/Primary | src/components/Button/Primary.tsx | 2 days ago |
| Card/Default | src/components/Card/index.tsx | 1 week ago |
| Input/Text | src/components/Input/Text.tsx | 3 days ago |

Is this mapping still accurate?

---

### If Not Found

---

**Atlas:** No component mapping found. Let's create one!

**Options:**
1. **Auto-discover** - I'll scan your codebase for components
2. **Start fresh** - Create mapping as we go
3. **Import from Figma** - Use Figma component library

---

## Auto-Discover Components

If auto-discover selected:

```yaml
discovery:
  search_paths:
    - src/components/
    - src/ui/
    - components/
  patterns:
    - "*.tsx"
    - "*.vue"
    - "*.svelte"
```

Found components:

---

**Atlas:** Found {count} potential code components:

| File | Detected Name | Type |
|------|---------------|------|
| src/components/Button/Primary.tsx | Button/Primary | React |
| src/components/Card/index.tsx | Card | React |
| src/components/Input/Text.tsx | Input/Text | React |

Now I need to map these to Figma components.

**Provide the Figma file URL** with your component library:

---

## Create Mapping

For each discovered code component, try to match to Figma:

```yaml
component_mapping:
  - figmaComponentKey: "abc123:456"
    figmaName: "Button/Primary"
    figmaNodeId: "123:456"
    codePath: "src/components/Button/Primary.tsx"
    framework: "react"
    lastSynced: null
    status: "mapped"

  - figmaComponentKey: null
    figmaName: null
    codePath: "src/components/Card/index.tsx"
    framework: "react"
    lastSynced: null
    status: "unmapped"  # No Figma match found
```

## Review Mapping

---

**Atlas:** Here's the component mapping:

**Mapped ({mappedCount}):**
| Code Component | Figma Component |
|----------------|-----------------|
| Button/Primary.tsx | Button/Primary |
| Input/Text.tsx | Input/Text |

**Unmapped ({unmappedCount}):**
| Code Component | Status |
|----------------|--------|
| Card/index.tsx | No Figma match |
| Modal/index.tsx | No Figma match |

**Options:**
1. **Continue with mapped** - Sync only matched components
2. **Map unmapped** - Help me find Figma matches
3. **Sync all** - Include unmapped (will create new in target)

---

## Save Mapping

Write mapping to `.figma-context/component-mapping.json`:

```json
{
  "version": "1.0",
  "figmaFileKey": "abc123",
  "components": [
    {
      "figmaComponentKey": "abc123:456",
      "figmaName": "Button/Primary",
      "figmaNodeId": "123:456",
      "codePath": "src/components/Button/Primary.tsx",
      "framework": "react",
      "lastSynced": null
    }
  ]
}
```

## Output

```yaml
mapping_loaded: true
mapping_file: ".figma-context/component-mapping.json"
components:
  total: {count}
  mapped: {count}
  unmapped: {count}
```

## Proceed

Proceed to Step 3 to fetch source state.
