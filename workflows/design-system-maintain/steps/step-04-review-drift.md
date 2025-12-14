---
stepNumber: 4
previousStep: step-03-detect-drift.md
nextStep: step-05-resolve-drift.md
---

# Step 4: Review Drift Findings

## Goal

Present the drift findings in detail for designer review.

## Instructions

Present each category of drift clearly.

---

**Atlas:** Here's what's drifted between your tokens and Figma.

---

## New Values in Figma

---

**New Colors Found:**

| Color | Usage | Found In | Suggestion |
|-------|-------|----------|------------|
| #7C3AED | 15x | Buttons, badges | Add as `color-accent-purple` |
| #EC4899 | 8x | Highlights | Add as `color-accent-pink` |

**New Spacing Values:**

| Value | Usage | Found In | Suggestion |
|-------|-------|----------|------------|
| 20px | 8x | Card padding | Add as `space-5` or adjust to 24px |
| 28px | 3x | Section gaps | Adjust to 24px or 32px |

**New Effects:**

| Effect | Usage | Found In | Suggestion |
|--------|-------|----------|------------|
| 0 8px 16px rgba(0,0,0,0.12) | 5x | Modals | Add as `shadow-lg-heavy` |

---

## Changed Values

---

**Values that differ from tokens:**

| Token | In Tokens | In Figma | Usage | Change |
|-------|-----------|----------|-------|--------|
| `color-primary` | #2563EB | #3B82F6 | 45x | Brighter blue |
| `space-4` | 16px | 18px | 12x | Slightly larger |
| `shadow-md` | 0 4px 6px... | 0 4px 8px... | 20x | More blur |

**Impact:** These changes affect {affectedElementCount} elements.

---

## Unused Tokens

---

**Tokens not found in Figma:**

| Token | Value | Status |
|-------|-------|--------|
| `color-accent-teal` | #14B8A6 | Not used |
| `shadow-xl` | 0 20px 25px... | Not used |
| `space-16` | 64px | Not used |

These might be:
- Reserved for future use
- Used in code but not in these Figma frames
- No longer needed

---

## Naming Issues

---

**Potential semantic mismatches:**

| Usage in Figma | Current Token | Expected |
|----------------|---------------|----------|
| Error buttons | `color-warning` | `color-error` |
| Secondary headings | `text-body` | `text-heading-3` |

---

## Summary

---

**Atlas:** **Drift Summary**

| Category | Count | Action Needed |
|----------|-------|---------------|
| New in Figma | {count} | Add to tokens or adjust Figma |
| Changed values | {count} | Pick source of truth |
| Unused tokens | {count} | Keep or remove |
| Naming issues | {count} | Review semantics |

**Total items to resolve:** {totalCount}

Ready to go through each item and decide how to resolve?

---

## Output

```yaml
review_complete: true
summary:
  new_in_figma: {count}
  changed_values: {count}
  unused_tokens: {count}
  naming_issues: {count}
  total: {count}
```

## Proceed

Proceed to Step 5 to resolve each drift item.
