---
stepNumber: 5
previousStep: step-04-review-drift.md
nextStep: step-06-apply-changes.md
---

# Step 5: Resolve Drift

## Goal

For each drift item, determine the resolution: update tokens, update Figma, or flag for discussion.

## Instructions

---

**Atlas:** Let's resolve each drift item. For each one, you'll choose:

- **Update tokens** - Figma is the source of truth
- **Update Figma** - Code/tokens are the source of truth
- **Skip** - Leave as-is for now
- **Flag** - Mark for team discussion

---

## Batch Options

For many items:

---

**Atlas:** You have {count} items to resolve.

**Quick options:**
1. **Review each** - Go through one by one
2. **Figma is truth** - Update all tokens to match Figma
3. **Tokens are truth** - Update Figma to match tokens
4. **Review by category** - Handle colors, then typography, etc.

---

## Resolve New Values

For each new value found in Figma:

---

**New Value {n}/{total}:** Color #7C3AED

**Usage:** 15 times (buttons, badges)
**Suggested name:** `color-accent-purple`

**Options:**
1. **Add to tokens** as `color-accent-purple`
2. **Add with different name** - Specify your own
3. **Adjust in Figma** - Change to existing token value
4. **Skip** - Leave untracked for now

---

## Resolve Changed Values

For each changed value:

---

**Changed Value {n}/{total}:** `color-primary`

**In tokens:** #2563EB
**In Figma:** #3B82F6
**Usage:** 45 elements

**Which is correct?**
1. **Figma is right** - Update token to #3B82F6
2. **Token is right** - Update 45 Figma elements to #2563EB
3. **Different value** - Specify what it should be
4. **Flag** - Mark for team discussion

---

## Resolve Unused Tokens

For each unused token:

---

**Unused Token {n}/{total}:** `color-accent-teal`

**Value:** #14B8A6
**Status:** Not found in any Figma frame

**Options:**
1. **Keep** - It's used elsewhere or reserved
2. **Remove** - Delete from tokens
3. **Flag** - Discuss with team

---

## Resolve Naming Issues

For each naming mismatch:

---

**Naming Issue {n}/{total}**

**Context:** Error buttons using `color-warning`
**Expected:** Should probably use `color-error`

**Options:**
1. **Fix in Figma** - Change to use `color-error`
2. **This is intentional** - Keep as-is
3. **Flag** - Discuss with team

---

## Resolution Summary

---

**Atlas:** Here's what we'll do:

**Update Tokens ({count}):**
- Add `color-accent-purple` (#7C3AED)
- Change `color-primary` to #3B82F6
- Remove `shadow-xl` (unused)

**Update Figma ({count}):**
- Change 12 elements from 18px to 16px
- Fix error button color

**Flagged ({count}):**
- `space-16` usage - discuss with team

**Skipped ({count}):**
- New 28px spacing value

**Ready to apply these changes?**

---

## Output

```yaml
resolutions:
  update_tokens:
    - action: "add"
      name: "color-accent-purple"
      value: "#7C3AED"
    - action: "change"
      name: "color-primary"
      old_value: "#2563EB"
      new_value: "#3B82F6"
    - action: "remove"
      name: "shadow-xl"

  update_figma:
    - nodes: ["123:456", "123:789"]
      property: "spacing"
      value: "16px"
    - nodes: ["124:100"]
      property: "fill"
      value: "#EF4444"

  flagged:
    - item: "space-16"
      reason: "Team discussion needed"

  skipped:
    - item: "28px spacing"
      reason: "User chose to skip"

summary:
  tokens_to_update: {count}
  figma_to_update: {count}
  flagged: {count}
  skipped: {count}
```

## Proceed

On confirmation, proceed to Step 6 to apply changes.
