---
stepNumber: 3
previousStep: step-02-fetch-all-context.md
nextStep: step-04-review-findings.md
---

# Step 3: Analyze Patterns

## Goal

Analyze the fetched design data to identify patterns, extract potential tokens, and find inconsistencies.

## Instructions

---

**Atlas:** Analyzing your designs for patterns...

I'm looking for:
- Colors used across your UI
- Typography styles
- Spacing patterns
- Effects like shadows and blurs

---

## Analysis Process

### 1. Color Analysis

Extract all colors from:
- Fill colors
- Stroke colors
- Text colors
- Effect colors (shadows)

Group by similarity:
```yaml
colors:
  raw_values:
    - value: "#2563EB"
      usage_count: 47
      contexts: ["button-fill", "link-text", "icon"]
    - value: "#2564EC"  # Similar!
      usage_count: 3
      contexts: ["button-fill"]

  groups:
    - primary_blue:
        values: ["#2563EB", "#2564EC"]
        recommended: "#2563EB"
        note: "2 similar blues - consider consolidating"
```

### 2. Typography Analysis

Extract typography patterns:
```yaml
typography:
  font_families:
    - family: "Inter"
      usage_count: 156
    - family: "Inter, sans-serif"  # Variation
      usage_count: 12

  font_sizes:
    - size: 14
      usage_count: 89
    - size: 16
      usage_count: 67
    - size: 15  # Inconsistent?
      usage_count: 3

  font_weights:
    - weight: 400
      usage_count: 120
    - weight: 500
      usage_count: 45
    - weight: 600
      usage_count: 38

  line_heights:
    - value: 1.5
      usage_count: 100
    - value: 24  # Absolute vs relative
      usage_count: 20
```

### 3. Spacing Analysis

Extract spacing patterns:
```yaml
spacing:
  padding_values:
    - value: 16
      usage_count: 45
    - value: 24
      usage_count: 32
    - value: 17  # Off-grid?
      usage_count: 2

  gap_values:
    - value: 8
      usage_count: 56
    - value: 12
      usage_count: 34

  detected_scale: [4, 8, 12, 16, 24, 32, 48]
  off_grid_values: [17, 15, 22]
```

### 4. Effects Analysis

Extract shadows and blurs:
```yaml
effects:
  shadows:
    - definition:
        x: 0
        y: 4
        blur: 6
        color: "rgba(0,0,0,0.1)"
      usage_count: 23
      contexts: ["card", "dropdown", "modal"]
    - definition:
        x: 0
        y: 2
        blur: 4
        color: "rgba(0,0,0,0.1)"
      usage_count: 15
      contexts: ["button-hover"]
```

### 5. Inconsistency Detection

Flag potential issues:
```yaml
inconsistencies:
  - type: "similar_colors"
    severity: "low"
    message: "Found 2 very similar blues (#2563EB, #2564EC)"
    recommendation: "Consolidate to #2563EB"

  - type: "off_grid_spacing"
    severity: "medium"
    message: "Found spacing value 17px not on 4px grid"
    recommendation: "Adjust to 16px or 20px"

  - type: "font_size_outlier"
    severity: "low"
    message: "15px font used 3 times, similar to 14px and 16px"
    recommendation: "Consider using 14px or 16px instead"
```

## Analysis Complete

---

**Atlas:** Analysis complete! Here's what I found:

**Colors:** {colorCount} unique values ({groupCount} semantic groups)
**Typography:** {fontCount} font styles
**Spacing:** {spacingCount} values ({onGrid}% on a {gridBase}px grid)
**Effects:** {effectCount} shadow/blur styles

**Inconsistencies Found:** {inconsistencyCount}
- {highSeverity} high priority
- {mediumSeverity} medium priority
- {lowSeverity} suggestions

Ready to review the findings?

---

## Output

```yaml
analysis_complete: true
findings:
  colors: {color analysis}
  typography: {typography analysis}
  spacing: {spacing analysis}
  effects: {effects analysis}
  inconsistencies: {list}
stats:
  unique_colors: {count}
  color_groups: {count}
  font_styles: {count}
  spacing_values: {count}
  effect_styles: {count}
  inconsistencies: {count}
```

## Proceed

Proceed to Step 4 to review findings.
