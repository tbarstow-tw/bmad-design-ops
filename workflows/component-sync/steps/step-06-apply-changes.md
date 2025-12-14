---
stepNumber: 6
previousStep: step-05-preview-changes.md
nextStep: step-07-update-mapping.md
---

# Step 6: Apply Changes

## Goal

Execute the approved sync changes.

## Instructions

---

**Atlas:** Applying approved changes...

---

## Figma → Code: Update Code Files

### Update Existing Components

For each approved code update:

1. Read current code file
2. Locate styling sections
3. Apply changes (preserve logic)
4. Write updated file

```typescript
// Before (Button/Primary.tsx)
const Button = styled.button`
  background-color: #2563EB;
  border-radius: 8px;
  padding: 12px 24px;
`;

// After
const Button = styled.button`
  background-color: #3B82F6;
  border-radius: 12px;
  padding: 14px 28px;
`;
```

### For Tailwind/CSS classes:

```tsx
// Before
<button className="bg-blue-600 rounded-lg px-6 py-3">

// After
<button className="bg-blue-500 rounded-xl px-7 py-3.5">
```

### Create New Components

For new components from Figma:

1. Generate component scaffold
2. Apply styling from Figma context
3. Add placeholder logic
4. Write to appropriate directory

---

**Atlas:** Creating new component...

**File:** `src/components/Card/Default.tsx`

```tsx
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className }) => {
  return (
    <div
      className={`
        bg-white
        rounded-lg
        p-4
        shadow-md
        ${className || ''}
      `}
    >
      {children}
    </div>
  );
};
```

---

## Code → Figma: Update Figma Components

### Check Bridge Connection

```
mcp__figma-svc-bridge__figma_bridge_status
```

If not connected:

---

**Atlas:** The Figma plugin isn't connected.

Please:
1. Open Figma
2. Run the figma-svc plugin
3. Let me know when ready

---

### Execute Figma Instructions

For each approved Figma update:

```yaml
payload:
  schemaVersion: "1.0"
  instructions:
    - action: "setFills"
      target: { nodeId: "123:456" }
      value:
        - type: "SOLID"
          color: { r: 0.149, g: 0.388, b: 0.921 }
```

```
mcp__figma-svc-bridge__figma_bridge_execute
```

### Handle Partial Failures

If some changes fail:

---

**Atlas:** Some changes couldn't be applied:

**Succeeded ({successCount}):**
- Button/Primary - 3 changes applied
- Input/Text - 1 change applied

**Failed ({failCount}):**
- Card/Default - Node not found
  - The component may have been deleted in Figma

**Options:**
1. **Continue** - Keep successful changes
2. **Rollback** - Undo all changes
3. **Retry failed** - Try again

---

## Progress Updates

---

**Atlas:** Applying changes...

**{direction}:**
- [x] Button/Primary (3 changes)
- [x] Input/Text (1 change)
- [ ] Card/Default (creating...)

{completed}/{total} components synced

---

## Success

---

**Atlas:** Changes applied!

**Updated:**
- {codeFilesUpdated} code files
- {figmaNodesUpdated} Figma nodes

All approved changes have been synced.

---

## Output

```yaml
changes_applied: true
results:
  code_updates:
    - file: "src/components/Button/Primary.tsx"
      changes_applied: 3
      status: "success"
  figma_updates:
    - nodeId: "123:456"
      changes_applied: 1
      status: "success"
  new_components:
    - file: "src/components/Card/Default.tsx"
      status: "created"
stats:
  succeeded: {count}
  failed: {count}
timestamp: "{ISO}"
```

## Proceed

Proceed to Step 7 to update mapping and generate report.
