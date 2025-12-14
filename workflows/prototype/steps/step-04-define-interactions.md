---
stepNumber: 4
previousStep: step-03b-analyze-interactions.md
nextStep: step-04b-user-interaction-interview.md
---

# Step 4: Define Interactions (Figma-Extracted)

## Goal

Present the interactions extracted from Figma and prepare for user interview.

## CRITICAL: This Step is Preparation Only

This step prepares a summary of what was found in Figma. The ACTUAL interaction decisions happen in **Step 4b: User Interaction Interview**, which is MANDATORY.

**DO NOT skip the user interview. DO NOT assume interactions based on Figma alone.**

## Instructions

Summarize what was extracted from Figma in Step 3b, then explicitly transition to user interview.

---

**Agent:** I've analyzed your Figma design and found these interactive elements:

**Buttons:** {list buttons with their text labels}
**Navigation:** {list nav items}
**Links:** {list action links like "Edit", "View", etc.}
**Form-like elements:** {list inputs, selects, etc.}
**Clickable cards:** {list card types}

**However, I don't know what you want these to DO.** Figma shows me the *appearance* but not the *behavior*.

Let me ask you about each one...

---

## Execution

### Priority Order

Process elements in this order (most impactful first):
1. Primary buttons (Submit, CTA, etc.)
2. Navigation items
3. Secondary buttons
4. Form inputs
5. Cards/list items
6. Other elements

### Interaction Questions

For each element, ask a simple question with clear options:

#### Buttons

---

**Kit:** When someone clicks the "**{button_text}**" button, what should happen?

1. **Show a message** - Display success/confirmation text
2. **Go to another page** - Navigate to a different screen
3. **Open a modal** - Show a popup dialog
4. **Submit a form** - If this is in a form, validate and show result
5. **Something else** - Tell me what you have in mind

---

#### Navigation Items

---

**Kit:** Your navigation has: {nav_items}

Should clicking these:

1. **Go to different pages** - Each item is a separate page/route
2. **Scroll to sections** - Smooth scroll to sections on the same page
3. **Show different content** - Tab-like switching without page change

---

#### Form Inputs

---

**Kit:** For the "**{input_name}**" field:

1. **Text input** - User types freely
2. **Email input** - Validates email format
3. **Password input** - Hides characters
4. **Dropdown** - Select from options (what options?)
5. **Date picker** - Calendar selection

Any validation needed? (required, min length, format)

---

#### Cards/List Items

---

**Kit:** When someone clicks one of these **{card_name}** cards:

1. **Go to detail page** - Navigate to a detail view
2. **Open a modal** - Show details in a popup
3. **Expand inline** - Show more info right there
4. **Select it** - Add to selection (like a checkbox)

---

#### Icons

---

**Kit:** The **{icon_name}** icon - when clicked:

1. **Toggle something** - Turn a feature on/off
2. **Open a menu** - Show dropdown options
3. **Navigate** - Go somewhere specific
4. **Trigger an action** - Do something specific (what?)

---

### Store Interactions

For each element, store the defined interaction:

```yaml
interactions:
  - elementId: "123:456"
    elementName: "Submit Button"
    trigger: "click"
    action:
      type: "show_message"
      message: "Form submitted successfully!"

  - elementId: "123:458"
    elementName: "Main Nav"
    trigger: "click"
    action:
      type: "navigate"
      targets:
        - item: "Home"
          route: "/"
        - item: "Products"
          route: "/products"
        - item: "About"
          route: "/about"

  - elementId: "123:459"
    elementName: "Email Field"
    trigger: "input"
    action:
      type: "form_input"
      inputType: "email"
      validation:
        required: true
        format: "email"
```

### Progress Feedback

After every 3-4 elements, give encouragement:

---

**Kit:** Great choices! We're about halfway through. {remaining} more to go...

---

### Completion

---

**Kit:** Awesome! We've defined interactions for all {total} elements.

**Quick summary:**
- {button_count} buttons with actions
- {nav_count} navigation routes
- {input_count} form inputs
- {card_count} clickable cards
- {other_count} other interactions

Ready to pick your tech stack?

---

## Output

```yaml
interactions: {full interaction definitions}
total_defined: {count}
has_navigation: true/false
has_forms: true/false
has_modals: true/false
```

## Proceed

Proceed to Step 5 to choose framework and styling.
