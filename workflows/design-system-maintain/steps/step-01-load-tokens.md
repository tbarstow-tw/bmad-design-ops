---
stepNumber: 1
nextStep: step-02-fetch-figma.md
---

# Step 1: Load Existing Tokens

## Goal

Load the current design token definitions to compare against Figma.

## Instructions

---

**Atlas:** Let's check how your design system has drifted.

**Where are your design tokens located?**

Provide the path to your token file(s):
- `design-tokens.json`
- `design-tokens.css`
- Or a directory containing token files

---

## Locate Token Files

Search common locations:
- `./design-tokens.json`
- `./tokens/`
- `./src/tokens/`
- `./styles/tokens/`

If found automatically:

---

**Atlas:** Found your design tokens!

- `design-tokens.json` ({tokenCount} tokens)
- `design-tokens.css` ({variableCount} CSS variables)

Is this the correct token file?

---

## Parse Tokens

Load and parse the token file:

```yaml
loaded_tokens:
  colors:
    - name: "color-primary"
      value: "#2563EB"
    - name: "color-text-primary"
      value: "#1F2937"
  typography:
    - name: "text-heading-1"
      value:
        fontSize: "32px"
        fontWeight: 700
  spacing:
    - name: "space-4"
      value: "16px"
  effects:
    - name: "shadow-md"
      value: "0 4px 6px rgba(0,0,0,0.1)"
```

## Handle Missing Tokens

If no tokens found:

---

**Atlas:** I couldn't find any design token files.

**Options:**
1. **Provide path** - Tell me where your tokens are
2. **Create new** - Run design-system-create workflow first
3. **Import from Figma** - Use Figma as the source of truth

---

## Token Summary

---

**Atlas:** Loaded your design system:

| Category | Count |
|----------|-------|
| Colors | {colorCount} |
| Typography | {typographyCount} |
| Spacing | {spacingCount} |
| Effects | {effectCount} |
| **Total** | **{totalCount}** |

**Last modified:** {fileModifiedDate}

Now let's fetch the current Figma state to compare.

---

## Output

```yaml
tokens_loaded: true
token_file: "{path}"
tokens:
  colors: {list}
  typography: {list}
  spacing: {list}
  effects: {list}
stats:
  total: {count}
  last_modified: "{date}"
```

## Proceed

Proceed to Step 2 to fetch current Figma state.
