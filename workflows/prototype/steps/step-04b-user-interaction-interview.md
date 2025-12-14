---
stepNumber: 4b
previousStep: step-04-define-interactions.md
nextStep: step-05-choose-framework.md
critical: true
---

# Step 4b: User Interaction Interview

## Goal

**MANDATORY**: Ask the user what they want each interactive element to DO. Never assume behaviors based on design alone.

## Why This Step is Critical

Figma designs show **visual state** but not **behavior**. An "Edit" button could:
- Open an inline editor
- Navigate to an edit page
- Open a modal dialog
- Trigger a drawer/panel
- Do nothing (static prototype)

Only the user knows what they need. **Always ask.**

## Instructions

Use the AskUserQuestion tool to systematically interview the user about interactions.

---

## Execution

### Part 1: Present Summary and Ask About Scope

First, ask the user which interactions they actually need functional:

```
**Agent:** Before we build, I need to know what should actually work in this prototype.

Here are all the interactive elements I found:

**Buttons:**
- "More actions" button
- "Download" button
- "View full tax report" button
- etc.

**Action Links:**
- "Edit" links (on Name, Email rows)
- "Learn more" links
- "View tracking link"
- etc.

**Navigation:**
- Left nav items (Dashboard, Plan codes, Resources, Support)
- Tab navigation (Overview, Estate summary, Documents, etc.)
- "Back to clients" link

**Which of these need to be functional?**
1. All of them - full interactive prototype
2. Only primary actions - buttons and main navigation
3. Navigation only - just page/section switching
4. Static - visual only, no interactions needed
5. Let me specify exactly which ones...
```

### Part 2: Deep Dive on Functional Elements

For each element the user wants functional, ask WHAT it should do:

#### For Buttons:

```
**Agent:** When someone clicks "{button_text}", what should happen?

1. **Show a message/toast** - Confirm the action succeeded
2. **Open a modal** - Show a dialog with more content
3. **Open a drawer/panel** - Slide-in panel from side
4. **Navigate to a page** - Go to a different route
5. **Download a file** - Trigger file download
6. **Expand/collapse** - Toggle visibility of related content
7. **Submit form data** - Validate and show result
8. **Custom behavior** - Tell me what you need
```

#### For "Edit" Links:

```
**Agent:** When someone clicks "Edit" on a row (like Name or Email), what should happen?

1. **Inline edit** - Field becomes editable right there
2. **Modal form** - Open a dialog with the edit form
3. **Navigate to edit page** - Go to a dedicated edit screen
4. **Drawer panel** - Slide-in form from the side
5. **Nothing for now** - Keep it static in this prototype
```

#### For Navigation:

```
**Agent:** For your navigation items, should clicking them:

1. **Change routes** - Each is a separate page (e.g., /dashboard, /plan-codes)
2. **Switch tabs** - Change visible content without page reload
3. **Scroll to section** - Smooth scroll on same page
4. **Show placeholder** - Display "Coming soon" or empty state
5. **Do nothing** - Static for this prototype
```

#### For Cards/List Items:

```
**Agent:** When someone clicks a card in "{section_name}", what should happen?

1. **Navigate to detail** - Go to a detail page
2. **Open modal** - Show details in popup
3. **Expand inline** - Show more info below the card
4. **Select/highlight** - Toggle selection state
5. **Nothing** - Cards are informational only
```

### Part 3: Ask About Hidden Interactions

**Critical:** Ask about interactions NOT visible in the design:

```
**Agent:** Are there any interactions you need that AREN'T visible in the current design?

For example:
- Keyboard shortcuts
- Hover tooltips with specific content
- Right-click context menus
- Drag and drop
- Swipe gestures (mobile)
- Form validation rules
- Loading states
- Error states

What else should this prototype handle?
```

### Part 4: Confirm Understanding

Before proceeding, summarize and confirm:

```
**Agent:** Here's what I'll build:

**Functional interactions:**
- "Edit" links → Open inline editor
- "Download" button → Show success toast
- Tab navigation → Switch visible content
- etc.

**Static elements (visual only):**
- Left nav items
- "More actions" button
- etc.

**Does this match what you need?**
```

## Output

Update `.figma-context/interactions.yaml` with user-confirmed behaviors:

```yaml
interactions:
  functional:
    - element: "Edit link (Name row)"
      trigger: click
      behavior: inline_edit
      details: "Field becomes editable, shows save/cancel buttons"

    - element: "Download button"
      trigger: click
      behavior: toast_message
      details: "Show 'Download started' confirmation"

    - element: "Tab navigation"
      trigger: click
      behavior: tab_switch
      details: "Show corresponding content section"

  static:
    - element: "More actions button"
      reason: "User specified static for this prototype"

    - element: "Left nav items"
      reason: "Navigation to other pages out of scope"

  hidden_requirements:
    - type: hover_state
      elements: ["All buttons", "All links"]
      behavior: "Show pointer cursor, subtle color change"

    - type: form_validation
      elements: ["Email field"]
      rules: ["required", "valid email format"]

user_confirmed: true
confirmation_date: {timestamp}
```

## Proceed

Only after user confirms the interaction summary, proceed to Step 5 (Choose Framework).

**NEVER proceed without user confirmation on interactions.**
