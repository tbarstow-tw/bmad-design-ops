---
stepNumber: 6
previousStep: step-05-name-tokens.md
nextStep: step-07-generate-docs.md
---

# Step 6: Generate Token Files

## Goal

Generate design token files in requested formats.

## Instructions

---

**Atlas:** Time to generate your token files!

**Which formats do you need?**

1. **JSON** - Standard format, works with most tools
2. **CSS Custom Properties** - Ready to use in CSS
3. **Both** (recommended)

---

## Format Selection

Based on user choice, generate appropriate files.

## Generate JSON Tokens

Create `design-tokens.json`:

```json
{
  "$schema": "https://design-tokens.github.io/community-group/format/",
  "colors": {
    "primary": {
      "$value": "#2563EB",
      "$type": "color",
      "$description": "Primary brand color"
    },
    "text": {
      "primary": {
        "$value": "#1F2937",
        "$type": "color"
      },
      "secondary": {
        "$value": "#6B7280",
        "$type": "color"
      }
    },
    "background": {
      "default": {
        "$value": "#FFFFFF",
        "$type": "color"
      },
      "subtle": {
        "$value": "#F3F4F6",
        "$type": "color"
      }
    },
    "success": {
      "$value": "#10B981",
      "$type": "color"
    },
    "error": {
      "$value": "#EF4444",
      "$type": "color"
    },
    "warning": {
      "$value": "#F59E0B",
      "$type": "color"
    }
  },
  "typography": {
    "heading-1": {
      "$value": {
        "fontFamily": "Inter",
        "fontSize": "32px",
        "fontWeight": 700,
        "lineHeight": 1.2
      },
      "$type": "typography"
    },
    "heading-2": {
      "$value": {
        "fontFamily": "Inter",
        "fontSize": "24px",
        "fontWeight": 600,
        "lineHeight": 1.3
      },
      "$type": "typography"
    },
    "body": {
      "$value": {
        "fontFamily": "Inter",
        "fontSize": "16px",
        "fontWeight": 400,
        "lineHeight": 1.5
      },
      "$type": "typography"
    }
  },
  "spacing": {
    "1": { "$value": "4px", "$type": "dimension" },
    "2": { "$value": "8px", "$type": "dimension" },
    "3": { "$value": "12px", "$type": "dimension" },
    "4": { "$value": "16px", "$type": "dimension" },
    "6": { "$value": "24px", "$type": "dimension" },
    "8": { "$value": "32px", "$type": "dimension" },
    "12": { "$value": "48px", "$type": "dimension" }
  },
  "effects": {
    "shadow-sm": {
      "$value": "0 1px 2px rgba(0,0,0,0.05)",
      "$type": "shadow"
    },
    "shadow-md": {
      "$value": "0 4px 6px rgba(0,0,0,0.1)",
      "$type": "shadow"
    },
    "shadow-lg": {
      "$value": "0 10px 15px rgba(0,0,0,0.1)",
      "$type": "shadow"
    }
  }
}
```

## Generate CSS Custom Properties

Create `design-tokens.css`:

```css
/**
 * Design Tokens
 * Generated from Figma audit
 * {timestamp}
 */

:root {
  /* Colors */
  --color-primary: #2563EB;
  --color-text-primary: #1F2937;
  --color-text-secondary: #6B7280;
  --color-background-default: #FFFFFF;
  --color-background-subtle: #F3F4F6;
  --color-success: #10B981;
  --color-error: #EF4444;
  --color-warning: #F59E0B;

  /* Typography - Font Families */
  --font-family-primary: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

  /* Typography - Font Sizes */
  --font-size-xs: 12px;
  --font-size-sm: 14px;
  --font-size-base: 16px;
  --font-size-lg: 20px;
  --font-size-xl: 24px;
  --font-size-2xl: 32px;

  /* Typography - Font Weights */
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  /* Typography - Line Heights */
  --line-height-tight: 1.2;
  --line-height-snug: 1.3;
  --line-height-normal: 1.5;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;

  /* Effects - Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);

  /* Border Radius (if detected) */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-full: 9999px;
}
```

## Write Files

---

**Atlas:** Generating your token files...

---

Write files to the specified output directory.

## Success

---

**Atlas:** Token files generated!

**Created:**
- `design-tokens.json` ({jsonSize} bytes)
- `design-tokens.css` ({cssSize} bytes)

**Location:** {output_path}

These files are ready to use in your projects. The JSON format follows the W3C Design Tokens Community Group specification.

---

## Output

```yaml
files_generated:
  - path: "{output_path}/design-tokens.json"
    format: "json"
    size: {bytes}
  - path: "{output_path}/design-tokens.css"
    format: "css"
    size: {bytes}
token_count:
  colors: {count}
  typography: {count}
  spacing: {count}
  effects: {count}
  total: {count}
```

## Proceed

Proceed to Step 7 to generate documentation.
