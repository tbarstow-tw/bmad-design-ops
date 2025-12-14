---
stepNumber: 2c
previousStep: step-02b-extract-tokens.md
nextStep: step-03-component-inventory.md
critical: true
---

# Step 2c: Extract All Assets

## Goal

Download ALL visual assets (icons AND images) from Figma BEFORE writing any component code. Never download assets on-demand during code generation.

## CRITICAL: Why This Step Matters

**This step MUST be completed before any code generation.**

Common failures without upfront asset extraction:
- Icons get recreated by hand (WRONG - lose fidelity)
- Images get missed and added later (inconsistent)
- Asset URLs expire during long sessions
- No traceability between code and Figma source

With upfront extraction:
- Every asset is the EXACT file from Figma
- Full inventory before coding starts
- Asset manifest provides traceability
- No recreating or approximating ANYTHING

---

**Kit:** Now I'll download every icon and image from your design. This ensures we use the EXACT assets from Figma—never recreated approximations.

---

## Execution

### 1. Create Assets Directory Structure

```bash
mkdir -p {project_path}/.figma-context/assets/icons
mkdir -p {project_path}/.figma-context/assets/images
mkdir -p {project_path}/public/icons
mkdir -p {project_path}/public/images
```

### 2. Identify All Asset Nodes

Call `get_design_context` and identify nodes that are assets:

**Icons (vector graphics):**
- Nodes with `type: "VECTOR"`
- Nodes with `type: "INSTANCE"` that are icon components
- Nodes named with icon keywords: "icon", "ico", "symbol"
- Small SVG-appropriate elements (< 64x64 typically)

**Images (raster graphics):**
- Nodes with `type: "RECTANGLE"` that have image fills
- Nodes with `fills` containing `type: "IMAGE"`
- Background images
- Photos, illustrations, avatars

**Logo/Branding:**
- Nodes named "logo", "brand", "wordmark"
- Company-specific assets

### 3. Extract Asset URLs from Design Context

The `get_design_context` response contains asset download URLs in this format:

```javascript
// In the returned code, look for:
const img = "https://www.figma.com/api/mcp/asset/{uuid}"
```

**Parse the entire response and extract ALL asset URLs.**

### 4. Download Each Asset

For each identified asset:

```bash
# Download icon
curl -sL "https://www.figma.com/api/mcp/asset/{uuid}" \
  -o "{project_path}/.figma-context/assets/icons/{name}.svg"

# Download image
curl -sL "https://www.figma.com/api/mcp/asset/{uuid}" \
  -o "{project_path}/.figma-context/assets/images/{name}.{ext}"
```

**Naming Convention:**
- Use Figma node name, sanitized (lowercase, hyphens)
- Example: `Lightning--bolt` → `lightning-bolt.svg`
- Example: `Hero Image` → `hero-image.png`

### 5. Validate Downloaded Assets

After downloading, validate each asset:

```bash
# Check file is not empty
[ -s "{file_path}" ] || echo "WARNING: Empty file"

# Check SVG is valid XML
xmllint --noout "{file_path}" 2>/dev/null || echo "WARNING: Invalid SVG"

# Check image dimensions
file "{file_path}" | grep -q "image" || echo "WARNING: Not an image"
```

**Common Issues:**
- Empty files (download failed)
- HTML error pages (auth expired)
- Corrupted files (incomplete download)

### 6. Copy to Public Directory

Copy validated assets to public directory for use in code:

```bash
cp {project_path}/.figma-context/assets/icons/*.svg {project_path}/public/icons/
cp {project_path}/.figma-context/assets/images/* {project_path}/public/images/
```

### 7. Create Asset Manifest

Create `.figma-context/assets/manifest.json`:

```json
{
  "extractedAt": "{ISO timestamp}",
  "source": {
    "fileKey": "{file_key}",
    "nodeId": "{root_node_id}"
  },
  "icons": [
    {
      "name": "logo",
      "figmaNodeId": "I4468:4330;6543:10281",
      "figmaAssetUuid": "6778d385-5153-43f6-8d01-8eaf90a2005c",
      "downloadedPath": ".figma-context/assets/icons/logo.svg",
      "publicPath": "/icons/logo.svg",
      "dimensions": { "width": 116, "height": 21 },
      "validated": true
    },
    {
      "name": "dashboard",
      "figmaNodeId": "4468:4335",
      "figmaAssetUuid": "e06796de-3815-4959-82c1-12a3ea9c0f0c",
      "downloadedPath": ".figma-context/assets/icons/dashboard.svg",
      "publicPath": "/icons/dashboard.svg",
      "dimensions": { "width": 17, "height": 17 },
      "validated": true
    }
    // ... ALL icons
  ],
  "images": [
    {
      "name": "hero-background",
      "figmaNodeId": "123:500",
      "figmaAssetUuid": "abc123-def456",
      "downloadedPath": ".figma-context/assets/images/hero-background.jpg",
      "publicPath": "/images/hero-background.jpg",
      "dimensions": { "width": 1920, "height": 1080 },
      "format": "jpeg",
      "validated": true
    }
    // ... ALL images
  ],
  "summary": {
    "totalIcons": 12,
    "totalImages": 3,
    "validated": 15,
    "failed": 0
  }
}
```

### 8. Generate Asset Index for Code

Create a TypeScript/JavaScript asset index for easy importing:

**`assets/index.ts`:**
```typescript
// Auto-generated asset index from Figma
// Source: {figma_url}
// Generated: {timestamp}
// DO NOT EDIT - Regenerate from Figma if assets change

export const icons = {
  logo: '/icons/logo.svg',
  dashboard: '/icons/dashboard.svg',
  planCodes: '/icons/plan-codes.svg',
  resources: '/icons/resources.svg',
  support: '/icons/support.svg',
  profile: '/icons/profile.svg',
  logout: '/icons/logout.svg',
  lightningBolt: '/icons/lightning-bolt.svg',
  governmentBuilding: '/icons/government-building.svg',
  warningInfo: '/icons/warning-icon.svg',
  checkCircle: '/icons/check-icon.svg',
} as const;

export const images = {
  heroBackground: '/images/hero-background.jpg',
} as const;

// Figma traceability
export const assetSources = {
  'logo': { nodeId: 'I4468:4330;6543:10281', uuid: '6778d385-5153-43f6-8d01-8eaf90a2005c' },
  // ... all assets with their Figma sources
} as const;
```

## Validation Checklist

Before proceeding, verify:

```yaml
assetValidation:
  icons:
    expected: {count_from_design}
    downloaded: {count_downloaded}
    validated: {count_valid}
    status: PASS | FAIL

  images:
    expected: {count_from_design}
    downloaded: {count_downloaded}
    validated: {count_valid}
    status: PASS | FAIL

  manifest:
    created: true
    traceable: true  # Every asset has figmaNodeId

  publicDirectory:
    iconsCopied: true
    imagesCopied: true
```

## Completion

---

**Kit:** All assets extracted!

**Asset Summary:**
- Icons: {icon_count} downloaded and validated
- Images: {image_count} downloaded and validated

**Files created:**
- `.figma-context/assets/manifest.json` (traceability)
- `.figma-context/assets/icons/` ({icon_count} files)
- `.figma-context/assets/images/` ({image_count} files)
- `public/icons/` (ready for use)
- `public/images/` (ready for use)

Every visual asset is now the EXACT file from your Figma design. No approximations, no recreations.

---

## Output

```yaml
assets_extracted: true
asset_manifest: .figma-context/assets/manifest.json
icons:
  count: {number}
  directory: public/icons/
images:
  count: {number}
  directory: public/images/
validation: PASS
all_assets_traced: true
```

## Error Handling

**If asset download fails:**
1. Check Figma authentication: `mcp__figma__whoami`
2. Verify node ID exists in the file
3. Try calling `get_design_context` on the specific node
4. Re-extract the asset URL

**If asset is corrupted:**
1. Delete the corrupted file
2. Re-download from Figma
3. If persistent, export manually from Figma desktop app

**If asset not found in design context:**
1. The asset may be in a nested component
2. Call `get_design_context` on parent nodes
3. Check if asset is actually a vector that needs export

## Anti-Patterns (NEVER DO)

1. **Never recreate icons by hand** - Even if it "looks simple"
2. **Never use placeholder images** - Always use exact Figma assets
3. **Never download assets during code generation** - All assets upfront
4. **Never assume asset names** - Use exact Figma node names
5. **Never skip validation** - Corrupted assets cause runtime errors

## Proceed

Continue to Step 3 to create the component inventory.
