---
stepNumber: 3
previousStep: step-02-fetch-figma.md
nextStep: step-04-review-drift.md
---

# Step 3: Detect Drift

## Goal

Compare Figma state against token definitions to identify drift.

## Instructions

---

**Atlas:** Analyzing differences between your tokens and Figma...

---

## Run Comparison

Use diff-figma-code task:

```yaml
task: diff-figma-code
inputs:
  source: figma
  tokens: {loaded_tokens}
  figma_state: {figma_current}
```

## Drift Categories

### 1. New in Figma (Not in Tokens)

Values found in Figma that don't exist in tokens:

```yaml
new_in_figma:
  - type: "color"
    value: "#7C3AED"
    usage_count: 15
    suggestion: "Add as color-accent-purple"

  - type: "spacing"
    value: "20px"
    usage_count: 8
    suggestion: "Add as space-5 or adjust to 24px"
```

### 2. Changed Values

Token values that differ from Figma:

```yaml
changed_values:
  - token: "color-primary"
    token_value: "#2563EB"
    figma_value: "#3B82F6"
    usage_count: 45
    direction: "figma_newer"

  - token: "space-4"
    token_value: "16px"
    figma_value: "18px"
    usage_count: 12
    direction: "inconsistent"
```

### 3. Unused Tokens

Tokens defined but not found in Figma:

```yaml
unused_tokens:
  - token: "color-accent-teal"
    value: "#14B8A6"
    note: "No instances found in Figma"

  - token: "shadow-xl"
    value: "0 20px 25px rgba(0,0,0,0.15)"
    note: "No instances found in Figma"
```

### 4. Naming Mismatches

Values that exist in both but with different semantic meaning:

```yaml
naming_issues:
  - figma_context: "Used for error buttons"
    token_assigned: "color-warning"
    expected: "color-error"
    recommendation: "Review semantic meaning"
```

## Calculate Drift Score

```yaml
drift_score:
  new_values: 5
  changed_values: 3
  unused_tokens: 2
  naming_issues: 1
  total: 11
  severity: "medium"  # low (<5), medium (5-15), high (>15)
```

## Analysis Complete

---

**Atlas:** Drift analysis complete!

**Summary:**
| Category | Count | Severity |
|----------|-------|----------|
| New in Figma | {newCount} | {severity} |
| Changed values | {changedCount} | {severity} |
| Unused tokens | {unusedCount} | {severity} |
| Naming issues | {namingCount} | {severity} |

**Overall drift:** {severity} ({totalCount} items)

Ready to review the findings?

---

## Output

```yaml
drift_detected: true
drift:
  new_in_figma: {list}
  changed_values: {list}
  unused_tokens: {list}
  naming_issues: {list}
drift_score:
  total: {count}
  severity: "{level}"
```

## Proceed

Proceed to Step 4 to review drift findings.
