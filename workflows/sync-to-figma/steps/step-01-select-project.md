---
stepNumber: 1
nextStep: step-02-detect-changes.md
---

# Step 1: Select Project

## Goal

Identify the prototype project to sync back to Figma.

## Instructions

---

**Sage:** Ready to sync your prototype changes back to Figma!

To do this, I need to know which prototype project you want to sync.

**Provide the project path:**
(This should be a folder with a `.figma-context/` directory)

---

## Validation

Check that the path:
1. Exists
2. Contains `.figma-context/manifest.json`
3. Has at least one frame in the manifest

```bash
ls {project_path}/.figma-context/manifest.json
```

## Read Manifest

Load the manifest to understand what we're syncing:

```json
{
  "figmaFileKey": "...",
  "figmaFileName": "...",
  "frames": [
    {
      "nodeId": "242:5808",
      "name": "Dashboard",
      "extractedAt": "...",
      "lastSynced": null
    }
  ]
}
```

## Confirm Source

---

**Sage:** Found your prototype!

**Figma Source:** {figmaFileName}
**Frame:** {frameName}
**Last extracted:** {extractedAt}
**Last synced:** {lastSynced or "Never - this will be the first sync"}

Ready to check for changes?

---

## Output

```yaml
project_path: {validated_path}
figma_file_key: {from manifest}
frame_node_id: {from manifest}
frame_name: {from manifest}
```

## Proceed

On confirmation, proceed to Step 2.
