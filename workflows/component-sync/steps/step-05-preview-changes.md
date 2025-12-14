---
stepNumber: 5
previousStep: step-04-detect-changes.md
nextStep: step-06-apply-changes.md
---

# Step 5: Preview Changes

## Goal

Show detailed preview of changes before applying.

## Instructions

---

**Atlas:** Here's what will change:

---

## Figma → Code Preview

### Code File Changes

For each component with changes:

---

**Component:** Button/Primary

**File:** `src/components/Button/Primary.tsx`

**Changes:**

```diff
- backgroundColor: "#2563EB"
+ backgroundColor: "#3B82F6"

- borderRadius: "8px"
+ borderRadius: "12px"

- padding: "12px 24px"
+ padding: "14px 28px"
```

**Impact:** Updates styling, preserves logic

---

### New Components to Create

---

**New Component:** Card/Default

**Will create:** `src/components/Card/Default.tsx`

**Based on Figma design:**
- 16px padding
- 8px border radius
- Shadow: md
- White background

---

## Code → Figma Preview

### Figma Changes

For each component with changes:

---

**Component:** Button/Primary

**Figma Node:** 123:456

**Instructions to execute:**

```yaml
- action: "setFills"
  target: { nodeId: "123:456" }
  value:
    - type: "SOLID"
      color: { r: 0.149, g: 0.388, b: 0.921 }

- action: "resize"
  target: { nodeId: "123:456" }
  width: 120
  height: 44
```

**Visual change:** Button will change from blue (#3B82F6) to darker blue (#2563EB)

---

## Bidirectional Conflicts

For conflicts, require explicit decision:

---

**Conflict:** Button/Primary - backgroundColor

| Source | Value | Last Modified |
|--------|-------|---------------|
| Figma | #3B82F6 | Dec 12, 10:00 AM |
| Code | #2563EB | Dec 13, 2:00 PM |

**Which is correct?**
1. **Use Figma value** (#3B82F6)
2. **Use code value** (#2563EB)
3. **Different value** - specify
4. **Skip** - don't sync this property

---

## Summary Preview

---

**Atlas:** **Sync Preview**

**Direction:** {direction}

**Will update:**
| Component | Changes | Action |
|-----------|---------|--------|
| Button/Primary | 3 style changes | Update code |
| Input/Text | 1 color change | Update code |
| Card/Default | New component | Create code |

**Will skip:**
- Modal/Default (unmapped)

**Approve these changes?**

1. **Apply all** - Sync everything shown
2. **Review each** - Approve one by one
3. **Edit selection** - Choose which to apply
4. **Cancel** - Don't sync anything

---

## Selective Approval

If reviewing each:

---

**Change 1/{total}:** Button/Primary - backgroundColor

#2563EB → #3B82F6

**Apply this change?**
1. **Yes** - Include in sync
2. **No** - Skip this change
3. **Modify** - Use different value

---

## Output

```yaml
preview_complete: true
approved_changes:
  - component: "Button/Primary"
    changes: {list}
    approved: true
  - component: "Input/Text"
    changes: {list}
    approved: true
skipped_changes:
  - component: "Modal/Default"
    reason: "User skipped"
```

## Proceed

On approval, proceed to Step 6 to apply changes.
