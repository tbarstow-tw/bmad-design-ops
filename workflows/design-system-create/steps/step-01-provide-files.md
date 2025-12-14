---
stepNumber: 1
nextStep: step-02-fetch-all-context.md
---

# Step 1: Provide Figma Files

## Goal

Collect the Figma file URLs to audit for design system extraction.

## Instructions

---

**Atlas:** I'll help you extract a design system from your existing Figma files.

**Which Figma files should I audit?**

You can provide:
- A single file URL (I'll audit the whole file)
- A specific frame URL (to focus on one area)
- Multiple URLs (to audit across files)

**Tip:** For best results, include your main UI screens - they contain the most design patterns.

---

## Collect URLs

Accept one or more Figma URLs:

```
https://figma.com/design/{fileKey}/{fileName}?node-id={nodeId}
```

For multiple files:

---

**Atlas:** Got it! Any other files to include?

1. **Add another file** - Include more in the audit
2. **That's all** - Start the audit with these files

---

## Validate URLs

For each URL, verify:
1. Valid Figma design URL format
2. Contains fileKey
3. node-id parameter (optional but recommended)

If invalid:

---

**Atlas:** That doesn't look like a valid Figma URL.

The URL should look like:
`https://figma.com/design/abc123/My-File?node-id=1-2`

Please check and try again.

---

## Confirm Scope

---

**Atlas:** Here's what I'll audit:

**Files:**
{for each file}
- {fileName} ({frameCount} frames selected)
{end}

**Total:** {totalFrames} frames across {fileCount} files

This audit will identify:
- Color palette
- Typography scale
- Spacing system
- Effects (shadows, blurs)

**Ready to start the audit?**

---

## Output

```yaml
audit_scope:
  files:
    - fileKey: "{key}"
      fileName: "{name}"
      nodeIds: ["{nodeId1}", "{nodeId2}"]
    - fileKey: "{key2}"
      ...
  total_frames: {count}
```

## Proceed

On confirmation, proceed to Step 2 to fetch design context.
