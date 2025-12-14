---
stepNumber: 3
previousStep: step-02-detect-changes.md
nextStep: step-04-execute-sync.md
---

# Step 3: Review Changes

## Goal

Present each change for designer approval before syncing to Figma.

## Instructions

Walk through changes one by one or in groups.

---

**Sage:** Let's review each change. You can approve, skip, or modify each one.

---

## Change Review Process

### Color Changes

For each color change:

---

**Change {n}/{total}:** Color Update

**Element:** {element_name}
**Node ID:** {node_id}

**Original (Figma):** {original_color} ⬛
**New (Prototype):** {new_color} ⬛

**Options:**
1. ✅ **Sync to Figma** - Update Figma with new color
2. ⏭️ **Skip** - Keep Figma as-is
3. 🔄 **Use different value** - Specify a different color

---

### Text Changes

For each text change:

---

**Change {n}/{total}:** Text Update

**Element:** {element_name}
**Node ID:** {node_id}

**Original:** "{original_text}"
**New:** "{new_text}"

**Options:**
1. ✅ **Sync to Figma** - Update text in Figma
2. ⏭️ **Skip** - Keep original text
3. ✏️ **Edit** - Use different text

---

### Typography Changes

For each typography change:

---

**Change {n}/{total}:** Typography Update

**Element:** {element_name}
**Property:** {property} (font-size, font-weight, etc.)

**Original:** {original_value}
**New:** {new_value}

**Options:**
1. ✅ **Sync to Figma**
2. ⏭️ **Skip**

---

### Batch Approval Option

If many changes:

---

**Sage:** You have {count} changes to review.

Would you like to:
1. **Review each one** - Go through individually
2. **Approve all** - Sync everything to Figma
3. **Approve by type** - Approve all colors, all text, etc.
4. **Skip all** - Cancel sync

---

## Build Approved List

Track which changes are approved:

```yaml
approved_changes:
  - nodeId: "123:456"
    action: "setFills"
    value: [...]
  - nodeId: "123:457"
    action: "setTextCharacters"
    value: "New text"

skipped_changes:
  - nodeId: "123:458"
    reason: "User chose to keep original"
```

## Confirmation

---

**Sage:** **Ready to sync!**

**Approved changes:** {approved_count}
**Skipped:** {skipped_count}

This will update {approved_count} elements in your Figma file.

**Proceed with sync?**

---

## Output

```yaml
approved_changes: {list}
skipped_changes: {list}
sync_instructions:
  schemaVersion: "1.0"
  instructions: {generated from approved changes}
user_confirmed: true
```

## Proceed

On confirmation, proceed to Step 4 to execute the sync.
