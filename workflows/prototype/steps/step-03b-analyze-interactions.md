---
stepNumber: 3b
previousStep: step-03-component-inventory.md
nextStep: step-04-define-interactions.md
---

# Step 3b: Analyze Interactive Elements

## Goal

Using the component inventory, identify which components have interactive behaviors (clicks, hovers, inputs, etc.).

## Instructions

Review each component in the inventory and flag those that need interaction handling.

---

**Kit:** Now let me identify which of these components need interactive behaviors...

---

## Execution

### 1. Load Component Inventory

Read the inventory from:
```
{project_path}/.figma-context/inventory.yaml
```

### 2. Identify Interactive Components

For each component, determine if it has interactions:

**Buttons/CTAs:**
- Components with "button", "btn", "cta" in name
- Elements with obvious click affordance

**Navigation:**
- Nav items that should trigger routing/state changes
- Tab components
- Breadcrumbs

**Links:**
- Text links that navigate
- "Learn more", "View details" patterns

**Form Inputs:**
- Text inputs
- Dropdowns
- Checkboxes/toggles
- Search fields

**Expandable/Collapsible:**
- Accordions
- Dropdown menus
- Modals that open/close

**Carousels/Sliders:**
- Previous/next buttons
- Dot indicators
- Swipe areas

### 3. Map Interactions to Components

```yaml
interactiveComponents:
  atoms:
    - component: Button
      interactions:
        - type: click
          trigger: onClick
          defaultBehavior: "console.log('clicked')"

    - component: Link
      interactions:
        - type: click
          trigger: onClick
          defaultBehavior: "navigate or scroll"

    - component: NavItem
      interactions:
        - type: click
          trigger: onClick
          behavior: "set active state"
        - type: hover
          trigger: onMouseEnter/Leave
          behavior: "show hover style"

  molecules:
    - component: InsightCard
      interactions:
        - element: "Learn more" link
          type: click
          trigger: onClick
          behavior: "open modal or navigate"

    - component: StatusCard
      interactions: []  # Not interactive

    - component: TableRow
      interactions:
        - element: "Edit" link
          type: click
          trigger: onClick
          behavior: "open edit modal"

  organisms:
    - component: InsightsCarousel
      interactions:
        - element: "Previous" button
          type: click
          behavior: "scroll carousel left"
        - element: "Next" button
          type: click
          behavior: "scroll carousel right"

    - component: NavigationSidebar
      interactions:
        - element: NavItems
          type: click
          behavior: "set active nav item"
```

### 4. Present Findings

---

**Kit:** I found **{interactive_count}** interactive elements across your components:

**Buttons & Links ({count}):**
{for each}
- {component}.{element}: {behavior}
{end}

**Navigation ({count}):**
{for each}
- {component}: {behavior}
{end}

**Carousels/Controls ({count}):**
{for each}
- {component}.{element}: {behavior}
{end}

**Forms ({count}):**
{for each}
- {component}: {input_type}
{end}

Does this look right? Any interactions I missed or included that shouldn't be interactive?

---

## User Feedback

Allow designer to:
- **Add interactions**: "The logo should also be clickable"
- **Remove interactions**: "Those icons aren't actually clickable"
- **Clarify behavior**: "That button opens a modal, not navigates"
- **Confirm**: "Looks good!"

## Output

```yaml
interactions_identified: true
interactive_components:
  atoms: {list}
  molecules: {list}
  organisms: {list}
total_interactions: {count}
confirmed_by_user: true
```

## Proceed

Continue to Step 4 to define specific interaction behaviors.
