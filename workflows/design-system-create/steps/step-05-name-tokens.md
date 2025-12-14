---
stepNumber: 5
previousStep: step-04-review-findings.md
nextStep: step-06-generate-tokens.md
---

# Step 5: Name Tokens

## Goal

Collaborate with the designer to establish meaningful token names.

## Instructions

---

**Atlas:** Now let's name your design tokens.

Good token names are:
- **Semantic** - Describe purpose, not appearance
- **Consistent** - Follow a naming pattern
- **Scalable** - Easy to extend later

---

## Naming Convention Choice

---

**Atlas:** First, which naming style do you prefer?

1. **Semantic** (recommended)
   - `color-primary`, `color-text-body`, `space-content-padding`
   - Best for: Design systems that evolve

2. **Descriptive**
   - `blue-600`, `gray-100`, `space-16`
   - Best for: Quick setup, familiar to Tailwind users

3. **Hybrid**
   - `color-primary-blue`, `text-body-gray-700`
   - Best for: Teams transitioning to semantic naming

---

## Color Token Naming

### Present for naming:

---

**Atlas:** Let's name your colors. I'll suggest names based on usage - feel free to change them.

**Primary Colors:**

| Current | Suggested Name | Your Name |
|---------|----------------|-----------|
| #2563EB | `color-primary` | _________ |
| #1F2937 | `color-text-primary` | _________ |
| #6B7280 | `color-text-secondary` | _________ |
| #F3F4F6 | `color-background-subtle` | _________ |

**State Colors:**

| Current | Suggested Name | Your Name |
|---------|----------------|-----------|
| #10B981 | `color-success` | _________ |
| #EF4444 | `color-error` | _________ |
| #F59E0B | `color-warning` | _________ |

**Options:**
1. **Use suggested names** - Accept my recommendations
2. **Name individually** - I'll go through each one
3. **Provide your naming scheme** - Tell me your pattern

---

## Typography Token Naming

---

**Atlas:** Now for typography:

| Style | Suggested Name |
|-------|----------------|
| 32px/700 | `text-heading-1` |
| 24px/600 | `text-heading-2` |
| 20px/600 | `text-heading-3` |
| 16px/400 | `text-body` |
| 14px/400 | `text-body-small` |
| 12px/400 | `text-caption` |

Does this naming work for you?

---

## Spacing Token Naming

---

**Atlas:** For spacing, I found a {base}px grid. Here's the scale:

| Value | Suggested Name |
|-------|----------------|
| 4px | `space-1` |
| 8px | `space-2` |
| 12px | `space-3` |
| 16px | `space-4` |
| 24px | `space-6` |
| 32px | `space-8` |
| 48px | `space-12` |

Alternative naming:
- T-shirt sizes: `space-xs`, `space-sm`, `space-md`...
- Descriptive: `space-tight`, `space-normal`, `space-loose`...

Which style do you prefer?

---

## Effects Token Naming

---

**Atlas:** Finally, shadows:

| Effect | Suggested Name |
|--------|----------------|
| Small shadow | `shadow-sm` |
| Medium shadow | `shadow-md` |
| Large shadow | `shadow-lg` |

---

## Confirmation

---

**Atlas:** Here's your final token naming:

**Colors:** {count} tokens
**Typography:** {count} tokens
**Spacing:** {count} tokens
**Effects:** {count} tokens

**Total:** {totalCount} design tokens

Ready to generate the token files?

---

## Output

```yaml
naming_complete: true
tokens:
  colors:
    - name: "color-primary"
      value: "#2563EB"
    - name: "color-text-primary"
      value: "#1F2937"
    # ...
  typography:
    - name: "text-heading-1"
      value:
        fontSize: "32px"
        fontWeight: 700
        lineHeight: 1.2
    # ...
  spacing:
    - name: "space-1"
      value: "4px"
    # ...
  effects:
    - name: "shadow-md"
      value: "0 4px 6px rgba(0,0,0,0.1)"
    # ...
```

## Proceed

On confirmation, proceed to Step 6 to generate token files.
