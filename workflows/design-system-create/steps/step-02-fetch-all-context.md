---
stepNumber: 2
previousStep: step-01-provide-files.md
nextStep: step-03-analyze-patterns.md
---

# Step 2: Fetch All Design Context

## Goal

Retrieve design context from all specified Figma files and frames.

## Instructions

---

**Atlas:** Fetching design data from your Figma files...

This may take a moment depending on how many frames you're auditing.

---

## Execution

### For Each File/Frame

Run the figma-context-fetch task:

```yaml
task: figma-context-fetch
inputs:
  figma_url: {url}
  output_dir: .design-system-audit/
```

### Aggregate Results

Combine all fetched contexts:

```yaml
audit_data:
  files:
    - fileKey: "abc123"
      fileName: "Main App"
      frames:
        - nodeId: "1:2"
          name: "Dashboard"
          context: {design_context}
        - nodeId: "1:3"
          name: "Settings"
          context: {design_context}
```

### Handle Errors

If a fetch fails:

---

**Atlas:** I couldn't fetch one of the frames:

**File:** {fileName}
**Frame:** {frameName}
**Error:** {error_message}

This might be because:
- The file isn't shared with me
- The node ID doesn't exist
- Network issue

**Options:**
1. **Skip this frame** - Continue with the others
2. **Retry** - Try fetching again
3. **New URL** - Provide a different URL

---

## Progress Updates

For large audits:

---

**Atlas:** Fetching design data...

- [x] Main App - Dashboard
- [x] Main App - Settings
- [ ] Marketing Site - Homepage
- [ ] Marketing Site - Pricing

{completed}/{total} frames complete

---

## Success

---

**Atlas:** Got all the design data!

**Fetched:**
- {fileCount} files
- {frameCount} frames
- {elementCount} elements analyzed

Now I'll scan for patterns...

---

## Output

```yaml
fetch_complete: true
audit_data:
  files: {aggregated data}
  stats:
    total_files: {count}
    total_frames: {count}
    total_elements: {count}
storage_path: .design-system-audit/
```

## Proceed

Proceed to Step 3 to analyze patterns.
