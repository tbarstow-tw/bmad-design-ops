---
stepNumber: 2
previousStep: step-01-load-tokens.md
nextStep: step-03-detect-drift.md
---

# Step 2: Fetch Current Figma State

## Goal

Retrieve the current state of the Figma file to compare against tokens.

## Instructions

---

**Atlas:** Now I'll fetch the current Figma designs to compare.

**Which Figma file should I check?**

This should be the same file your tokens were originally extracted from.

---

## Determine Figma Source

### If manifest exists

Check for `.figma-context/manifest.json`:

---

**Atlas:** Found your Figma reference:

**File:** {figmaFileName}
**Last synced:** {lastSynced}

Should I use this file for comparison?

---

### If no manifest

---

**Atlas:** I need the Figma file URL to compare against.

Please provide the Figma URL for your design source.

---

## Fetch Design Context

Run figma-context-fetch task:

```yaml
task: figma-context-fetch
inputs:
  figma_url: {url}
  output_dir: .design-system-audit/current/
```

## Extract Current Values

Parse the fetched context to extract:
- All color values currently in use
- Typography styles
- Spacing values
- Effects

```yaml
figma_current:
  colors:
    - value: "#2563EB"
      usage_count: 45
      nodes: ["123:456", "123:789"]
    - value: "#2564EC"  # New/different!
      usage_count: 8
      nodes: ["124:100"]
  typography:
    - fontSize: 32
      fontWeight: 700
      usage_count: 12
  spacing:
    - value: 16
      usage_count: 34
  effects:
    - shadow: "0 4px 6px rgba(0,0,0,0.1)"
      usage_count: 20
```

## Fetch Progress

---

**Atlas:** Fetching current Figma state...

- [x] Connected to Figma
- [x] Retrieved design context
- [ ] Extracting values...

---

## Success

---

**Atlas:** Got the current Figma state!

**Found:**
- {colorCount} color values
- {typographyCount} typography styles
- {spacingCount} spacing values
- {effectCount} effects

Ready to compare against your tokens.

---

## Output

```yaml
figma_fetched: true
figma_state:
  colors: {list}
  typography: {list}
  spacing: {list}
  effects: {list}
stats:
  fetched_at: "{timestamp}"
```

## Proceed

Proceed to Step 3 to detect drift.
