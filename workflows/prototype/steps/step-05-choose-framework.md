---
stepNumber: 5
previousStep: step-04b-user-interaction-interview.md
nextStep: step-06-generate-code.md
---

# Step 5: Choose Framework

## Goal

Help the designer choose the right technology stack for their prototype.

## Instructions

Present options in simple, non-technical language.

---

**Kit:** Now let's pick how to build your prototype. Don't worry - I'll explain what each option means!

---

## Framework Selection

---

**Kit:** **How will this prototype be used?**

1. **Quick shareable demo** (Recommended)
   - Plain HTML/CSS/JS
   - Works everywhere, no setup needed
   - Great for: stakeholder reviews, quick tests

2. **Developers will extend it**
   - React with Vite
   - Clean component structure
   - Great for: handing off to dev team

3. **Needs to feel like a real app**
   - Next.js
   - Full routing, feels production-ready
   - Great for: user testing, client demos

---

### Smart Default

If the designer is unsure, recommend based on their earlier answers:

- Has navigation/multiple pages → **Next.js** or **React**
- Simple single page → **HTML/CSS/JS**
- Mentioned "developers" → **React**
- Mentioned "quick" or "fast" → **HTML/CSS/JS**

## Styling Selection

---

**Kit:** **How should I style it?**

1. **Tailwind CSS** (Recommended)
   - Modern, utility-based
   - Easy to tweak later
   - Most developers know it

2. **Plain CSS**
   - Traditional stylesheets
   - No dependencies
   - Simpler to understand

3. **CSS Modules**
   - Scoped styles per component
   - Good for larger prototypes
   - Prevents style conflicts

---

### Smart Default

- React/Next.js → **Tailwind CSS**
- Plain HTML → **Plain CSS** or **Tailwind CSS**

## Additional Options

---

**Kit:** A few more quick questions:

**Include mock data?**
- Yes - I'll generate realistic placeholder content
- No - Use the exact text from your Figma design

**Add dark mode support?**
- Yes - I'll set up theme switching
- No - Just the design as-is

---

## Store Choices

```yaml
framework:
  type: "react" | "nextjs" | "html"
  bundler: "vite" | "next" | "none"

styling:
  type: "tailwind" | "css" | "css-modules"

options:
  mockData: true | false
  darkMode: true | false
```

## Confirmation

---

**Kit:** Perfect! Here's what I'll build:

**Framework:** {framework_name}
**Styling:** {styling_name}
**Mock data:** {yes/no}
**Dark mode:** {yes/no}

This will give you a {description based on choices}.

Ready to generate? This usually takes about 30 seconds...

---

Wait for confirmation before proceeding.

## Output

```yaml
tech_stack:
  framework: {type}
  styling: {type}
  options:
    mockData: {boolean}
    darkMode: {boolean}
confirmed: true
```

## Proceed

On confirmation, proceed to Step 6 to generate code.
