---
stepNumber: 2
previousStep: step-01-select-project.md
nextStep: step-03-review-changes.md
---

# Step 2: Detect Changes

## Goal

Compare the current prototype code against the original Figma context to find changes.

## Instructions

---

**Sage:** 🔍 Scanning your prototype for changes...

---

## Execution

### Run diff-figma-code Task

Execute with direction "code-to-figma":

```yaml
task: diff-figma-code
inputs:
  project_path: {project_path}
  direction: code-to-figma
```

### Analyze Results

The task returns:
- Color changes
- Text content changes
- Typography changes
- Layout/spacing changes

### Categorize by Impact

**Visual Changes:**
- Colors modified
- Shadows/effects changed

**Content Changes:**
- Text updated
- New content added

**Structural Changes:**
- Layout modified
- Elements added/removed

## Present Summary

---

**Sage:** Found **{totalChanges}** changes in your prototype!

**Summary:**
- 🎨 {colorChanges} color changes
- 📝 {textChanges} text updates
- 🔤 {typographyChanges} typography changes
- 📐 {layoutChanges} layout adjustments

Would you like to review each change before syncing to Figma?

---

## Handle No Changes

If no changes detected:

---

**Sage:** Your prototype matches the original Figma design - no changes to sync!

This might mean:
- You haven't made any changes yet
- Changes were only to interactions (not synced to Figma)
- The code structure doesn't map to the original nodes

---

## Output

```yaml
changes_detected: true/false
change_summary:
  total: {count}
  colors: {count}
  text: {count}
  typography: {count}
  layout: {count}
changes: {full change details from task}
```

## Proceed

If changes detected and user wants to review, proceed to Step 3.
