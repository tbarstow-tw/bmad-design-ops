---
stepNumber: 7
previousStep: step-06-generate-tokens.md
nextStep: null
---

# Step 7: Generate Documentation

## Goal

Create human-readable documentation for the design system.

## Instructions

---

**Atlas:** Let me create documentation for your design system.

This will include:
- Visual token reference
- Usage guidelines
- Code examples

---

## Generate DESIGN_SYSTEM.md

Create comprehensive documentation:

```markdown
# Design System

> Auto-generated from Figma audit on {date}

## Overview

This design system was extracted from:
{for each file}
- [{fileName}](https://figma.com/design/{fileKey})
{end}

**Token Count:** {totalTokens}
- {colorCount} colors
- {typographyCount} typography styles
- {spacingCount} spacing values
- {effectCount} effects

---

## Colors

### Primary

| Token | Value | Preview |
|-------|-------|---------|
| `--color-primary` | #2563EB | ![#2563EB](https://via.placeholder.com/20/2563EB/2563EB) |

### Text

| Token | Value | Preview |
|-------|-------|---------|
| `--color-text-primary` | #1F2937 | ![#1F2937](https://via.placeholder.com/20/1F2937/1F2937) |
| `--color-text-secondary` | #6B7280 | ![#6B7280](https://via.placeholder.com/20/6B7280/6B7280) |

### Background

| Token | Value | Preview |
|-------|-------|---------|
| `--color-background-default` | #FFFFFF | ![#FFFFFF](https://via.placeholder.com/20/FFFFFF/FFFFFF) |
| `--color-background-subtle` | #F3F4F6 | ![#F3F4F6](https://via.placeholder.com/20/F3F4F6/F3F4F6) |

### Semantic

| Token | Value | Usage |
|-------|-------|-------|
| `--color-success` | #10B981 | Success messages, positive actions |
| `--color-error` | #EF4444 | Error states, destructive actions |
| `--color-warning` | #F59E0B | Warning messages, caution states |

---

## Typography

### Type Scale

| Token | Size | Weight | Line Height |
|-------|------|--------|-------------|
| `text-heading-1` | 32px | 700 | 1.2 |
| `text-heading-2` | 24px | 600 | 1.3 |
| `text-heading-3` | 20px | 600 | 1.4 |
| `text-body` | 16px | 400 | 1.5 |
| `text-body-small` | 14px | 400 | 1.5 |
| `text-caption` | 12px | 400 | 1.4 |

### Usage

```css
.heading {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
}

.body-text {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-normal);
  line-height: var(--line-height-normal);
}
```

---

## Spacing

### Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | Tight spacing, icon gaps |
| `--space-2` | 8px | Default small spacing |
| `--space-3` | 12px | Medium-small spacing |
| `--space-4` | 16px | Default content spacing |
| `--space-6` | 24px | Section spacing |
| `--space-8` | 32px | Large section spacing |
| `--space-12` | 48px | Page-level spacing |

### Usage

```css
.card {
  padding: var(--space-4);
  gap: var(--space-3);
}

.section {
  margin-bottom: var(--space-8);
}
```

---

## Effects

### Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | 0 1px 2px rgba(0,0,0,0.05) | Subtle elevation |
| `--shadow-md` | 0 4px 6px rgba(0,0,0,0.1) | Cards, dropdowns |
| `--shadow-lg` | 0 10px 15px rgba(0,0,0,0.1) | Modals, popovers |

### Usage

```css
.card {
  box-shadow: var(--shadow-md);
}

.card:hover {
  box-shadow: var(--shadow-lg);
}
```

---

## Files

| File | Format | Description |
|------|--------|-------------|
| `design-tokens.json` | JSON | W3C Design Tokens format |
| `design-tokens.css` | CSS | CSS Custom Properties |

---

## Maintenance

This design system was auto-generated. To update:

1. Make changes in Figma
2. Run the design-system-maintain workflow
3. Review and approve changes

---

*Generated with design-ops module*
```

## Write Documentation

---

**Atlas:** Writing documentation...

---

## Success

---

**Atlas:** Your design system is complete!

**Generated Files:**
- `design-tokens.json` - Token definitions
- `design-tokens.css` - CSS custom properties
- `DESIGN_SYSTEM.md` - Documentation

**Location:** {output_path}

**Next Steps:**
1. Add these files to your project
2. Import `design-tokens.css` in your styles
3. Reference tokens using CSS variables
4. Use `design-system-maintain` workflow to keep in sync with Figma

---

## Summary

---

**Atlas:** **Design System Audit Complete**

**Source:** {fileCount} Figma files audited
**Tokens:** {totalTokens} design tokens extracted

**Inconsistencies found:** {inconsistencyCount}
{if inconsistencies > 0}
- Run `sync-to-figma` to fix these in your Figma file
{end}

Your design system is now documented and ready to use!

---

## Output

```yaml
workflow_complete: true
output_files:
  - design-tokens.json
  - design-tokens.css
  - DESIGN_SYSTEM.md
stats:
  files_audited: {count}
  total_tokens: {count}
  inconsistencies: {count}
```

## Workflow Complete

The design-system-create workflow is complete. The extracted design system is ready for use.
