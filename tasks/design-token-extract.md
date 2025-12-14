# Task: design-token-extract

Extract design tokens (colors, typography, spacing) from Figma design context and output in various formats.

## Purpose

This task converts Figma styles into usable design tokens:
1. Analyzes Figma context for recurring values
2. Groups similar values and identifies inconsistencies
3. Generates token files in JSON and/or CSS format
4. Creates human-readable documentation

## Input

- `context_path` (required): Path to `.figma-context/` or specific frame JSON
- `output_format` (required): "json" | "css" | "both"
- `output_path` (required): Where to write token files
- `naming_convention` (optional): "semantic" | "descriptive" (default: semantic)

## Output

- `design-tokens.json` - Tokens in JSON format
- `design-tokens.css` - CSS custom properties
- Token extraction report with statistics

## Execution

```xml
<task>
  <name>design-token-extract</name>

  <instructions>
    You are executing the design-token-extract task. Follow these steps:

    ## Step 1: Load Design Context

    Read all frame contexts from:
    ```
    {context_path}/frames/*.json
    ```

    Or a single frame if specified directly.

    ## Step 2: Extract Raw Values

    Scan the context for:

    ### Colors
    - Fill colors from all nodes
    - Stroke colors
    - Effect colors (shadows)
    - Text colors

    ```yaml
    rawColors:
      - value: "#3B82F6"
        usage: ["fill", "text"]
        count: 47
        nodes: ["123:456", "123:457", ...]
      - value: "#3B83F6"  # Potential typo
        usage: ["fill"]
        count: 3
        nodes: ["123:500", ...]
    ```

    ### Typography
    - Font families
    - Font sizes
    - Font weights
    - Line heights
    - Letter spacing

    ```yaml
    rawTypography:
      fontFamilies:
        - value: "Inter"
          count: 156
        - value: "Inter, sans-serif"
          count: 2  # Inconsistent
      fontSizes:
        - value: "14px"
          count: 45
        - value: "16px"
          count: 38
        - value: "24px"
          count: 12
    ```

    ### Spacing
    - Padding values (from auto-layout)
    - Gap values
    - Margin patterns

    ```yaml
    rawSpacing:
      - value: "8px"
        count: 34
      - value: "16px"
        count: 28
      - value: "24px"
        count: 15
    ```

    ### Effects
    - Shadow definitions
    - Blur values
    - Border radii

    ## Step 3: Identify Patterns and Inconsistencies

    ### Group Similar Values
    Colors within 5% difference → likely same intended color
    Spacing within 2px → likely same intended value

    ### Flag Inconsistencies
    ```yaml
    inconsistencies:
      colors:
        - primary: "#3B82F6"
          variants: ["#3B83F6", "#3B82F5"]
          recommendation: "Consolidate to #3B82F6"
      typography:
        - issue: "Inter vs Inter, sans-serif"
          recommendation: "Standardize to 'Inter'"
    ```

    ## Step 4: Generate Semantic Names

    ### Color Naming
    Based on usage and value:
    - Primary colors → `color-primary-{shade}`
    - Grays → `color-gray-{shade}`
    - Semantic → `color-success`, `color-error`, etc.

    ### Typography Naming
    - `font-size-xs`, `font-size-sm`, `font-size-base`, etc.
    - `font-weight-normal`, `font-weight-medium`, `font-weight-bold`
    - `line-height-tight`, `line-height-normal`, `line-height-relaxed`

    ### Spacing Naming
    - `spacing-1` (4px), `spacing-2` (8px), `spacing-4` (16px), etc.
    - Or semantic: `spacing-xs`, `spacing-sm`, `spacing-md`, etc.

    ## Step 5: Generate Output Files

    ### JSON Format
    ```json
    {
      "$schema": "https://design-tokens.org/schema.json",
      "colors": {
        "primary": {
          "50": { "value": "#EFF6FF" },
          "100": { "value": "#DBEAFE" },
          "500": { "value": "#3B82F6" },
          "600": { "value": "#2563EB" },
          "900": { "value": "#1E3A8A" }
        },
        "gray": {
          "50": { "value": "#F9FAFB" },
          "500": { "value": "#6B7280" },
          "900": { "value": "#111827" }
        }
      },
      "typography": {
        "fontFamily": {
          "sans": { "value": "Inter, system-ui, sans-serif" },
          "mono": { "value": "JetBrains Mono, monospace" }
        },
        "fontSize": {
          "xs": { "value": "12px" },
          "sm": { "value": "14px" },
          "base": { "value": "16px" },
          "lg": { "value": "18px" },
          "xl": { "value": "20px" },
          "2xl": { "value": "24px" }
        },
        "fontWeight": {
          "normal": { "value": "400" },
          "medium": { "value": "500" },
          "semibold": { "value": "600" },
          "bold": { "value": "700" }
        }
      },
      "spacing": {
        "1": { "value": "4px" },
        "2": { "value": "8px" },
        "3": { "value": "12px" },
        "4": { "value": "16px" },
        "6": { "value": "24px" },
        "8": { "value": "32px" }
      },
      "borderRadius": {
        "sm": { "value": "4px" },
        "md": { "value": "8px" },
        "lg": { "value": "12px" },
        "full": { "value": "9999px" }
      }
    }
    ```

    ### CSS Format
    ```css
    :root {
      /* Colors - Primary */
      --color-primary-50: #EFF6FF;
      --color-primary-100: #DBEAFE;
      --color-primary-500: #3B82F6;
      --color-primary-600: #2563EB;
      --color-primary-900: #1E3A8A;

      /* Colors - Gray */
      --color-gray-50: #F9FAFB;
      --color-gray-500: #6B7280;
      --color-gray-900: #111827;

      /* Typography - Font Family */
      --font-family-sans: Inter, system-ui, sans-serif;
      --font-family-mono: JetBrains Mono, monospace;

      /* Typography - Font Size */
      --font-size-xs: 12px;
      --font-size-sm: 14px;
      --font-size-base: 16px;
      --font-size-lg: 18px;
      --font-size-xl: 20px;
      --font-size-2xl: 24px;

      /* Typography - Font Weight */
      --font-weight-normal: 400;
      --font-weight-medium: 500;
      --font-weight-semibold: 600;
      --font-weight-bold: 700;

      /* Spacing */
      --spacing-1: 4px;
      --spacing-2: 8px;
      --spacing-3: 12px;
      --spacing-4: 16px;
      --spacing-6: 24px;
      --spacing-8: 32px;

      /* Border Radius */
      --radius-sm: 4px;
      --radius-md: 8px;
      --radius-lg: 12px;
      --radius-full: 9999px;
    }
    ```

    ## Step 6: Return Summary

    ```json
    {
      "success": true,
      "outputFiles": {
        "json": "{output_path}/design-tokens.json",
        "css": "{output_path}/design-tokens.css"
      },
      "statistics": {
        "colors": {
          "unique": 12,
          "consolidated": 10,
          "inconsistencies": 2
        },
        "typography": {
          "fontFamilies": 2,
          "fontSizes": 6,
          "fontWeights": 4
        },
        "spacing": {
          "unique": 8
        }
      },
      "inconsistencies": [
        // List of flagged issues
      ]
    }
    ```
  </instructions>
</task>
```

## Dependencies

- `.figma-context/` with design data
- Write access to output path

## Used By

- `design-system-create` workflow
- `prototype` workflow (optional token extraction)
