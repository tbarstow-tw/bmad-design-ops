# Task: figma-context-fetch

Retrieve design context from a Figma URL and cache it in the project's `.figma-context/` directory.

## Purpose

This task is the foundation for all Design Ops workflows. It:
1. Extracts file key and node ID from a Figma URL
2. Calls the Figma MCP to get full design context
3. Stores the result in a structured cache for later use
4. Enables iterative tweaks and bidirectional sync

## Input

- `figma_url` (required): Full Figma URL with node selection
  - Format: `https://figma.com/design/{fileKey}/{fileName}?node-id={nodeId}`
- `project_path` (optional): Where to store `.figma-context/` (defaults to current directory)

## Output

- Creates/updates `.figma-context/manifest.json`
- Creates `.figma-context/frames/{nodeId}.json` with full design context
- Returns the design context object

## Execution

```xml
<task>
  <name>figma-context-fetch</name>

  <instructions>
    You are executing the figma-context-fetch task. Follow these steps exactly:

    ## Step 1: Parse the Figma URL

    Extract from the provided URL:
    - `fileKey`: The file identifier (e.g., "ZiHGs3LJoOXBocrr5RZUOx")
    - `nodeId`: The selected node (e.g., "242:5808" from "node-id=242-5808")

    URL format: https://figma.com/design/{fileKey}/{fileName}?node-id={nodeId}

    Note: Node IDs in URLs use dashes (242-5808) but the API uses colons (242:5808)

    ## Step 2: Fetch Design Context

    Call the Figma MCP to get design context:

    ```
    mcp__figma__get_design_context
      fileKey: {extracted fileKey}
      nodeId: {extracted nodeId, with colon format}
    ```

    This returns:
    - Node tree structure
    - Text content with node IDs
    - Colors/fills with node IDs
    - Component instances
    - Asset URLs

    ## Step 3: Create Directory Structure

    Ensure the following structure exists:

    ```
    {project_path}/
    └── .figma-context/
        ├── manifest.json
        ├── frames/
        │   └── {nodeId}.json
        └── assets/
    ```

    ## Step 4: Update Manifest

    Read or create `.figma-context/manifest.json`:

    ```json
    {
      "figmaFileKey": "{fileKey}",
      "figmaFileName": "{extracted from URL or API}",
      "lastUpdated": "{ISO timestamp}",
      "frames": [
        {
          "nodeId": "{nodeId}",
          "name": "{frame name from context}",
          "extractedAt": "{ISO timestamp}",
          "lastSynced": null,
          "generatedFile": null
        }
      ]
    }
    ```

    If manifest exists, add/update the frame entry (don't duplicate).

    ## Step 5: Store Frame Context

    Write the full design context to `.figma-context/frames/{nodeId}.json`:

    ```json
    {
      "nodeId": "{nodeId}",
      "fileKey": "{fileKey}",
      "extractedAt": "{ISO timestamp}",
      "figmaUrl": "{original URL}",
      "context": {
        // Full response from Figma MCP
      }
    }
    ```

    Use the nodeId with dashes for filename (242-5808.json) for filesystem safety.

    ## Step 6: Return Result

    Return a summary:

    ```json
    {
      "success": true,
      "nodeId": "{nodeId}",
      "frameName": "{name}",
      "contextPath": ".figma-context/frames/{nodeId}.json",
      "manifestPath": ".figma-context/manifest.json",
      "interactiveElements": {
        "buttons": {count},
        "links": {count},
        "inputs": {count},
        "other": {count}
      }
    }
    ```

    ## Error Handling

    - If URL parsing fails: Return error with expected format
    - If Figma MCP fails: Return error with troubleshooting (check auth, check URL)
    - If file write fails: Return error with path issue
  </instructions>

  <example>
    Input:
      figma_url: https://figma.com/design/ZiHGs3LJoOXBocrr5RZUOx/Dashboard?node-id=242-5808
      project_path: ./my-prototype

    Output:
      {
        "success": true,
        "nodeId": "242:5808",
        "frameName": "Dashboard - Main",
        "contextPath": ".figma-context/frames/242-5808.json",
        "manifestPath": ".figma-context/manifest.json",
        "interactiveElements": {
          "buttons": 3,
          "links": 5,
          "inputs": 2,
          "other": 1
        }
      }
  </example>
</task>
```

## Dependencies

- Figma MCP must be configured and authenticated
- `mcp__figma__get_design_context` tool available

## Used By

- `prototype` workflow
- `sync-to-figma` workflow
- `design-system-create` workflow
- `design-system-maintain` workflow
- `component-sync` workflow
