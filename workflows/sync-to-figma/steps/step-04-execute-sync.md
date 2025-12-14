---
stepNumber: 4
previousStep: step-03-review-changes.md
nextStep: null
---

# Step 4: Execute Sync

## Goal

Push approved changes to Figma via figma-svc-bridge.

## Instructions

---

**Sage:** 🔄 Syncing changes to Figma...

Make sure:
- Figma is open with your design file
- The figma-svc plugin is running

---

## Execution

### 1. Check Bridge Connection

```
mcp__figma-svc-bridge__figma_bridge_status
```

If not connected:

---

**Sage:** The Figma plugin isn't connected. Please:

1. Open Figma
2. Go to Plugins → figma-svc
3. Run the plugin
4. Let me know when it's ready

---

### 2. Execute Instructions

Use figma-svc-bridge to execute the approved changes:

```
mcp__figma-svc-bridge__figma_bridge_execute
  payload:
    schemaVersion: "1.0"
    instructions: {approved_changes}
```

### 3. Handle Results

Check execution results:

```yaml
result:
  success: true
  instructionResults:
    - instructionIndex: 0
      success: true
      nodeId: "123:456"
    - instructionIndex: 1
      success: true
      nodeId: "123:457"
```

### 4. Handle Errors

If any instruction fails:

---

**Sage:** ⚠️ Some changes couldn't be synced:

**Failed:**
- {element_name}: {error_message}

**Succeeded:**
- {count} changes applied

Common issues:
- Node was deleted in Figma
- Node type doesn't support this property
- Plugin lost connection

Would you like to retry the failed changes?

---

### 5. Update Manifest

Update `.figma-context/manifest.json`:

```json
{
  "frames": [
    {
      "nodeId": "242:5808",
      "lastSynced": "{current ISO timestamp}",
      "syncHistory": [
        {
          "timestamp": "{ISO}",
          "changesApplied": {count},
          "changesFailed": {count}
        }
      ]
    }
  ]
}
```

## Success

---

**Sage:** ✅ **Sync complete!**

**Updated in Figma:**
- 🎨 {color_count} colors
- 📝 {text_count} text elements
- 🔤 {typography_count} typography styles

Your Figma file now reflects the prototype changes.

**Synced at:** {timestamp}

---

## Summary

---

**Sage:** **Sync Summary**

**Source:** {project_path}
**Target:** {figma_file_name}
**Frame:** {frame_name}

**Changes applied:** {success_count}
**Changes skipped:** {skipped_count}
**Errors:** {error_count}

Your Figma source file is now up to date with your prototype learnings!

**Tip:** The `.figma-context/` folder tracks all syncs, so you can always see the history.

---

## Output

```yaml
sync_complete: true
timestamp: {ISO}
results:
  succeeded: {count}
  failed: {count}
  skipped: {count}
manifest_updated: true
```

## Workflow Complete

The sync-to-figma workflow is complete. The Figma source file has been updated with prototype changes.
