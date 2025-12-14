---
stepNumber: 4
previousStep: step-03-analyze-patterns.md
nextStep: step-05-name-tokens.md
---

# Step 4: Review Findings

## Goal

Present the audit findings for review, highlighting patterns and inconsistencies.

## Instructions

Present findings in a clear, visual format.

---

**Atlas:** Here's your design system audit!

---

## Color Palette

### Present Colors

---

**Colors Found:**

**Primary Colors** (high usage)
| Color | Hex | Usage | Contexts |
|-------|-----|-------|----------|
| Blue | #2563EB | 47x | buttons, links, icons |
| Dark Gray | #1F2937 | 89x | headings, body text |
| Light Gray | #F3F4F6 | 56x | backgrounds, borders |

**Secondary Colors** (medium usage)
| Color | Hex | Usage | Contexts |
|-------|-----|-------|----------|
| Green | #10B981 | 12x | success states |
| Red | #EF4444 | 8x | error states |
| Yellow | #F59E0B | 5x | warnings |

**One-off Colors** (low usage - may be inconsistencies)
| Color | Hex | Usage | Similar To |
|-------|-----|-------|------------|
| #2564EC | 3x | Very similar to #2563EB |
| #F4F5F7 | 2x | Very similar to #F3F4F6 |

---

## Typography

### Present Typography

---

**Typography Styles Found:**

**Font Family:** {primaryFont}

**Type Scale:**
| Name (suggested) | Size | Weight | Line Height | Usage |
|------------------|------|--------|-------------|-------|
| Heading 1 | 32px | 700 | 1.2 | 12x |
| Heading 2 | 24px | 600 | 1.3 | 28x |
| Heading 3 | 20px | 600 | 1.4 | 34x |
| Body | 16px | 400 | 1.5 | 89x |
| Body Small | 14px | 400 | 1.5 | 67x |
| Caption | 12px | 400 | 1.4 | 23x |

**Outliers:**
- 15px font (3x) - Consider adjusting to 14px or 16px

---

## Spacing

### Present Spacing

---

**Spacing Scale Found:**

Based on a **{gridBase}px** base unit:

| Token (suggested) | Value | Usage |
|-------------------|-------|-------|
| space-1 | 4px | 12x |
| space-2 | 8px | 56x |
| space-3 | 12px | 34x |
| space-4 | 16px | 45x |
| space-6 | 24px | 32x |
| space-8 | 32px | 18x |
| space-12 | 48px | 8x |

**Off-grid values:**
- 17px (2x) - Should be 16px?
- 22px (1x) - Should be 24px?

---

## Effects

### Present Effects

---

**Shadow Styles Found:**

| Name (suggested) | Definition | Usage |
|------------------|------------|-------|
| shadow-sm | 0 1px 2px rgba(0,0,0,0.05) | 8x |
| shadow-md | 0 4px 6px rgba(0,0,0,0.1) | 23x |
| shadow-lg | 0 10px 15px rgba(0,0,0,0.1) | 5x |

---

## Inconsistency Report

---

**Atlas:** **Audit Findings**

**High Priority** (should fix)
{for each high severity}
- {message}
  - **Recommendation:** {recommendation}
{end}

**Medium Priority** (consider fixing)
{for each medium severity}
- {message}
  - **Recommendation:** {recommendation}
{end}

**Low Priority** (minor suggestions)
{for each low severity}
- {message}
{end}

---

## User Decision

---

**Atlas:** How would you like to proceed?

1. **Accept findings** - Use detected patterns as-is
2. **Fix inconsistencies first** - I'll help clean up in Figma before generating tokens
3. **Manual adjustments** - Let's discuss specific changes

---

## Output

```yaml
findings_reviewed: true
user_decision: "accept" | "fix_first" | "manual"
```

## Proceed

On acceptance, proceed to Step 5 to name tokens.
