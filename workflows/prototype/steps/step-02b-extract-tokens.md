---
stepNumber: 2b
previousStep: step-02-fetch-context.md
nextStep: step-02c-extract-assets.md
critical: true
---

# Step 2b: Extract Design Tokens

## Goal

Extract ALL design tokens from the Figma design BEFORE writing any component code. These tokens become the single source of truth for all styling values.

## CRITICAL: Why This Step Matters

**This step MUST be completed before any code generation.**

Without extracted tokens:
- Colors will be approximated by eye (wrong)
- Typography will be guessed (wrong)
- Spacing will be estimated (wrong)

With extracted tokens:
- Every value comes directly from Figma data
- Code uses token references, not hardcoded values
- Changes can be made in one place

---

**Kit:** Now I need to extract all the design tokens from your Figma file. This ensures every color, font, and spacing value in the code matches your design exactly.

---

## Execution

### 1. Create Tokens Directory

```bash
mkdir -p {project_path}/.figma-context/tokens
```

### 2. Extract Color Tokens

Call `get_design_context` on the root frame and parse ALL color values:

```
mcp__figma__get_design_context
  fileKey: {file_key}
  nodeId: {root_node_id}
```

**Extract from response:**
- All `fills` with `type: "SOLID"` → hex colors
- All `strokes` → border colors
- All `effects` with shadows → shadow colors

**Create `tokens/colors.json`:**
```json
{
  "extractedAt": "{ISO timestamp}",
  "source": {
    "fileKey": "{file_key}",
    "nodeId": "{node_id}"
  },
  "colors": {
    "backgrounds": {
      "primary": { "hex": "#1e2a4a", "figmaNodeId": "123:456" },
      "secondary": { "hex": "#edf0f8", "figmaNodeId": "123:457" },
      "surface": { "hex": "#ffffff", "figmaNodeId": "123:458" }
    },
    "text": {
      "primary": { "hex": "#262429", "figmaNodeId": "123:459" },
      "secondary": { "hex": "#6b7280", "figmaNodeId": "123:460" },
      "link": { "hex": "#496eb6", "figmaNodeId": "123:461" }
    },
    "borders": {
      "default": { "hex": "#e5e7eb", "figmaNodeId": "123:462" }
    },
    "status": {
      "success": { "hex": "#3a8038", "figmaNodeId": "123:463" },
      "warning": { "hex": "#86590e", "figmaNodeId": "123:464" },
      "error": { "hex": "#dc2626", "figmaNodeId": "123:465" }
    },
    "badges": {
      "successBg": { "hex": "#eaf6ea", "figmaNodeId": "123:466" },
      "warningBg": { "hex": "#fcf3e3", "figmaNodeId": "123:467" }
    }
  }
}
```

### 3. Extract Typography Tokens

Parse ALL text nodes for typography values:

**Extract:**
- `fontFamily`
- `fontSize` (in px)
- `fontWeight`
- `lineHeight` (as multiplier or px)
- `letterSpacing`

**Create `tokens/typography.json`:**
```json
{
  "extractedAt": "{ISO timestamp}",
  "typography": {
    "headingXl": {
      "fontFamily": "Frank Ruhl Libre",
      "fontSize": "32px",
      "fontWeight": "400",
      "lineHeight": "1.2",
      "letterSpacing": "0",
      "figmaNodeId": "123:470"
    },
    "headingLg": {
      "fontFamily": "Frank Ruhl Libre",
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "1.3",
      "letterSpacing": "0",
      "figmaNodeId": "123:471"
    },
    "bodyMd": {
      "fontFamily": "Inter",
      "fontSize": "14px",
      "fontWeight": "400",
      "lineHeight": "1.5",
      "letterSpacing": "0",
      "figmaNodeId": "123:472"
    },
    "bodySm": {
      "fontFamily": "Inter",
      "fontSize": "12px",
      "fontWeight": "400",
      "lineHeight": "1.5",
      "letterSpacing": "0",
      "figmaNodeId": "123:473"
    },
    "label": {
      "fontFamily": "Inter",
      "fontSize": "12px",
      "fontWeight": "700",
      "lineHeight": "1.5",
      "letterSpacing": "0.05em",
      "textTransform": "uppercase",
      "figmaNodeId": "123:474"
    }
  }
}
```

### 4. Extract Spacing Tokens

Parse auto-layout values and padding/margins:

**Extract from auto-layout frames:**
- `itemSpacing` → gap values
- `paddingTop`, `paddingRight`, `paddingBottom`, `paddingLeft`

**Create `tokens/spacing.json`:**
```json
{
  "extractedAt": "{ISO timestamp}",
  "spacing": {
    "scale": [4, 8, 12, 16, 20, 24, 32, 40, 48, 64],
    "semantic": {
      "cardPadding": { "value": "24px", "figmaNodeId": "123:480" },
      "sectionGap": { "value": "32px", "figmaNodeId": "123:481" },
      "itemGap": { "value": "16px", "figmaNodeId": "123:482" },
      "inlineGap": { "value": "8px", "figmaNodeId": "123:483" }
    }
  }
}
```

### 5. Extract Effect Tokens

Parse shadows and other effects:

**Create `tokens/effects.json`:**
```json
{
  "extractedAt": "{ISO timestamp}",
  "shadows": {
    "sm": {
      "value": "0 1px 2px rgba(0,0,0,0.05)",
      "figmaNodeId": "123:490"
    },
    "md": {
      "value": "0 4px 6px rgba(0,0,0,0.1)",
      "figmaNodeId": "123:491"
    }
  },
  "borderRadius": {
    "sm": { "value": "4px", "figmaNodeId": "123:492" },
    "md": { "value": "8px", "figmaNodeId": "123:493" },
    "lg": { "value": "12px", "figmaNodeId": "123:494" },
    "full": { "value": "9999px", "figmaNodeId": "123:495" }
  }
}
```

### 6. Generate Framework Config

Based on extracted tokens, generate the appropriate config file:

**For Tailwind (`tailwind.config.js`):**
```javascript
// Auto-generated from Figma tokens - DO NOT EDIT MANUALLY
// Source: {figma_url}
// Generated: {timestamp}

module.exports = {
  theme: {
    extend: {
      colors: {
        'tw-navy': '#1e2a4a',
        'tw-periwinkle': '#edf0f8',
        'tw-gray': '#6b7280',
        'tw-gray-dark': '#262429',
        // ... all extracted colors
      },
      fontFamily: {
        'frank': ['Frank Ruhl Libre', 'serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      // ... spacing, shadows, etc.
    }
  }
}
```

**For CSS Variables:**
```css
/* Auto-generated from Figma tokens - DO NOT EDIT MANUALLY */
/* Source: {figma_url} */
/* Generated: {timestamp} */

:root {
  /* Colors */
  --color-navy: #1e2a4a;
  --color-periwinkle: #edf0f8;
  /* ... */

  /* Typography */
  --font-heading: 'Frank Ruhl Libre', serif;
  --font-body: 'Inter', sans-serif;
  /* ... */

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  /* ... */
}
```

### 7. Validate Token Extraction

Before proceeding, validate:

```yaml
tokenValidation:
  colors:
    extracted: {count}
    minimumRequired: 5
    status: PASS | FAIL
  typography:
    extracted: {count}
    minimumRequired: 3
    status: PASS | FAIL
  spacing:
    extracted: {count}
    minimumRequired: 4
    status: PASS | FAIL
```

## Completion

---

**Kit:** Design tokens extracted!

**Token Summary:**
- Colors: {color_count} values
- Typography: {typography_count} styles
- Spacing: {spacing_count} values
- Effects: {effect_count} definitions

**Files created:**
- `.figma-context/tokens/colors.json`
- `.figma-context/tokens/typography.json`
- `.figma-context/tokens/spacing.json`
- `.figma-context/tokens/effects.json`
- `tailwind.config.js` (or CSS variables)

Every styling value in your prototype will reference these tokens. This ensures pixel-perfect accuracy.

---

## Output

```yaml
tokens_extracted: true
token_files:
  - .figma-context/tokens/colors.json
  - .figma-context/tokens/typography.json
  - .figma-context/tokens/spacing.json
  - .figma-context/tokens/effects.json
framework_config: tailwind.config.js | styles/tokens.css
validation: PASS
```

## Error Handling

**If colors seem incomplete:**
- Call `get_design_context` on specific sections
- Some colors may only appear in nested components

**If typography varies:**
- Document all variations found
- Group by semantic meaning (heading, body, label)

## Proceed

Continue to Step 2c to extract all assets (icons AND images).
