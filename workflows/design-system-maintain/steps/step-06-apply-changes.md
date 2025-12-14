---
stepNumber: 6
previousStep: step-05-resolve-drift.md
nextStep: step-07-generate-report.md
---

# Step 6: Apply Changes

## Goal

Execute the approved changes to tokens and/or Figma.

## Instructions

---

**Atlas:** Applying your approved changes...

---

## Apply Token Updates

### Add New Tokens

For each new token to add:

```json
// Add to design-tokens.json
{
  "colors": {
    "accent-purple": {
      "$value": "#7C3AED",
      "$type": "color",
      "$description": "Added during drift resolution"
    }
  }
}
```

### Update Existing Tokens

For each token value change:

```json
// Update in design-tokens.json
{
  "colors": {
    "primary": {
      "$value": "#3B82F6",  // Updated from #2563EB
      "$type": "color"
    }
  }
}
```

### Remove Unused Tokens

For each token to remove:
- Delete from JSON
- Delete from CSS

### Regenerate CSS

Update `design-tokens.css` to match JSON changes:

```css
:root {
  --color-primary: #3B82F6;  /* Updated */
  --color-accent-purple: #7C3AED;  /* Added */
  /* --shadow-xl removed */
}
```

## Apply Figma Updates

### Check Bridge Connection

```
mcp__figma-svc-bridge__figma_bridge_status
```

If not connected:

---

**Atlas:** The Figma plugin isn't connected. Please:

1. Open Figma
2. Go to Plugins → figma-svc
3. Run the plugin
4. Let me know when it's ready

---

### Execute Figma Changes

Build and execute instructions:

```yaml
payload:
  schemaVersion: "1.0"
  instructions:
    - action: "setFills"
      target:
        nodeId: "123:456"
      value:
        - type: "SOLID"
          color: { r: 0.937, g: 0.267, b: 0.267 }
```

Use figma-svc-bridge:

```
mcp__figma-svc-bridge__figma_bridge_execute
```

### Handle Errors

If Figma updates fail:

---

**Atlas:** Some Figma updates couldn't be applied:

**Failed:**
- Node 123:456: {error_message}

**Succeeded:**
- {count} elements updated

**Options:**
1. **Retry failed** - Try again
2. **Skip failed** - Continue without them
3. **Cancel** - Revert token changes too

---

## Progress Updates

---

**Atlas:** Applying changes...

**Tokens:**
- [x] Added 2 new tokens
- [x] Updated 3 token values
- [x] Removed 1 unused token
- [x] Regenerated CSS

**Figma:**
- [x] Updated 12 spacing values
- [x] Fixed 3 color references
- [ ] Updating shadows...

---

## Success

---

**Atlas:** Changes applied!

**Tokens updated:**
- 2 added
- 3 changed
- 1 removed

**Figma updated:**
- 15 elements modified

All changes saved. Generating report...

---

## Output

```yaml
changes_applied: true
token_changes:
  added: {count}
  updated: {count}
  removed: {count}
  file: "{path}"
figma_changes:
  elements_updated: {count}
  failed: {count}
timestamp: "{ISO}"
```

## Proceed

Proceed to Step 7 to generate the sync report.
