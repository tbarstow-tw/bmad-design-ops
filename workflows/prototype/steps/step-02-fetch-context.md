---
stepNumber: 2
previousStep: step-01-get-figma-url.md
nextStep: step-03-analyze-frame.md
---

# Step 2: Fetch Design Context

## Goal

Retrieve the full design context from Figma and cache it locally.

## Instructions

Inform the designer that you're fetching their design:

---

**Kit:** Great! Let me fetch your design from Figma...

🔄 Connecting to Figma...

---

## Execution

### 1. Create Project Directory

Ask the designer where to create the prototype project:

"Where should I create your prototype project?"

**Options:**
- `./prototype-{frame-name}` (recommended - creates in current directory)
- Custom path

Create the directory structure:

```bash
mkdir -p {project_path}/.figma-context/frames
mkdir -p {project_path}/.figma-context/assets
```

### 2. Call Figma MCP

Use the Figma MCP to get design context:

```
mcp__figma__get_design_context
  fileKey: {file_key from step 1}
  nodeId: {node_id from step 1}
```

### 3. Store Context

Execute the `figma-context-fetch` task logic:

**Create manifest.json:**
```json
{
  "figmaFileKey": "{file_key}",
  "figmaFileName": "{from URL or API}",
  "lastUpdated": "{ISO timestamp}",
  "frames": [
    {
      "nodeId": "{node_id}",
      "name": "{frame name from context}",
      "extractedAt": "{ISO timestamp}",
      "lastSynced": null,
      "generatedFile": null
    }
  ]
}
```

**Create frames/{node_id}.json:**
```json
{
  "nodeId": "{node_id}",
  "fileKey": "{file_key}",
  "extractedAt": "{ISO timestamp}",
  "figmaUrl": "{original URL}",
  "context": {
    // Full Figma MCP response
  }
}
```

### 4. Confirm Success

---

**Kit:** ✅ Got it! I've cached your design locally.

**Design:** {frame_name}
**File:** {file_name}
**Location:** `{project_path}/.figma-context/`

This cache lets me reference your design for tweaks later, and enables syncing changes back to Figma.

---

## Error Handling

**If Figma MCP fails (auth):**

"I couldn't connect to Figma. Let's check your authentication:

1. Make sure Figma MCP is configured
2. You may need to re-authenticate

Run: `mcp__figma__whoami` to check your connection."

**If node not found:**

"I couldn't find that frame in the Figma file. This might happen if:
- The frame was deleted
- The node ID changed
- You don't have access to this file

Could you double-check the URL and try again?"

## Output

```yaml
project_path: {created_project_path}
context_cached: true
frame_name: {name_from_figma}
manifest_path: {project_path}/.figma-context/manifest.json
frame_context_path: {project_path}/.figma-context/frames/{node_id}.json
```

## Proceed

Automatically proceed to Step 3 to analyze the frame.
