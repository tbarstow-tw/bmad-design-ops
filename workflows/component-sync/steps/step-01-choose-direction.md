---
stepNumber: 1
nextStep: step-02-load-mapping.md
---

# Step 1: Choose Sync Direction

## Goal

Determine which direction to sync components.

## Instructions

---

**Atlas:** Let's sync your components between Figma and code.

**Which direction do you want to sync?**

1. **Figma → Code**
   - Update code components to match Figma designs
   - Preserves existing logic, updates styling
   - Best when: Design changes were made in Figma

2. **Code → Figma**
   - Update Figma components to match code
   - Uses figma-svc-bridge to modify Figma
   - Best when: Code changes need to reflect in Figma

3. **Bidirectional Check**
   - See what's different in both directions
   - Decide case-by-case which is truth
   - Best when: Unsure what changed where

---

## Direction Selection

Based on user choice, set the sync direction:

```yaml
sync_direction: "figma-to-code" | "code-to-figma" | "bidirectional"
```

## Confirm Selection

### Figma → Code

---

**Atlas:** Got it! I'll update your code components to match Figma.

**What this will do:**
- Fetch latest Figma component designs
- Compare against your code components
- Generate updated code (styling/markup)
- Preserve your existing logic and handlers

Ready to continue?

---

### Code → Figma

---

**Atlas:** Got it! I'll update Figma to match your code components.

**What this will do:**
- Analyze your code components
- Compare against Figma components
- Generate figma-svc instructions
- Update Figma via the bridge

**Note:** Make sure the figma-svc plugin is running in Figma.

Ready to continue?

---

### Bidirectional

---

**Atlas:** I'll compare both directions and show you what's different.

**What this will do:**
- Fetch Figma component state
- Analyze code component state
- Show differences in both directions
- Let you choose resolution for each

Ready to continue?

---

## Output

```yaml
direction_chosen: true
sync_direction: "{direction}"
```

## Proceed

On confirmation, proceed to Step 2 to load component mapping.
