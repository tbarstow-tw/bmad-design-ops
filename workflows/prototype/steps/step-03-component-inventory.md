---
stepNumber: 3
previousStep: step-02c-extract-assets.md
nextStep: step-03b-analyze-interactions.md
---

# Step 3: Component Inventory

## Goal

Create a complete inventory of all components in the design, organized by complexity level (atoms → molecules → organisms). This inventory determines the BUILD ORDER for atomic construction.

## CRITICAL: Why This Step Matters

Components must be built in dependency order:
1. **Atoms** first (no dependencies)
2. **Molecules** second (depend on atoms)
3. **Organisms** third (depend on molecules)

Without an inventory:
- Components get built in random order
- Dependencies aren't available when needed
- Errors cascade through the codebase

With an inventory:
- Clear build order established
- Each component has defined inputs/outputs
- Verification can happen at each level

---

**Kit:** Let me analyze your design and create a component inventory. This determines the order I'll build everything—smallest pieces first, then combining them into larger sections.

---

## Execution

### 1. Analyze Design Structure

Load the cached design context and identify distinct UI elements:

```
{project_path}/.figma-context/frames/{node_id}.json
```

### 2. Identify Atoms (Smallest Building Blocks)

Atoms are elements that cannot be broken down further:

**Visual Atoms:**
- Icons (from asset manifest)
- Badges/Tags
- Buttons (single button styles)
- Links
- Input fields
- Labels
- Dividers/Separators

**For each atom, extract:**
```yaml
atom:
  name: Badge
  figmaNodeId: "123:456"
  variants:
    - name: success
      figmaNodeId: "123:457"
      props:
        backgroundColor: "{token: badges.successBg}"
        textColor: "{token: status.success}"
        text: "example"
    - name: warning
      figmaNodeId: "123:458"
      props:
        backgroundColor: "{token: badges.warningBg}"
        textColor: "{token: status.warning}"
        text: "example"
  requiredTokens:
    - badges.successBg
    - badges.warningBg
    - status.success
    - status.warning
  requiredAssets: []
```

### 3. Identify Molecules (Combinations of Atoms)

Molecules combine atoms into functional units:

**Examples:**
- StatusCard (icon + text + badge)
- InsightCard (icon + heading + description + link)
- TaxDetailCard (icon + heading + badge + description)
- TableRow (label + value + action)
- NavItem (icon + text)

**For each molecule, extract:**
```yaml
molecule:
  name: InsightCard
  figmaNodeId: "4414:72851"
  composition:
    - atom: Icon (lightning-bolt)
    - atom: Label ("INSIGHT")
    - atom: Heading
    - atom: Paragraph
    - atom: Link ("Learn more")
  layout:
    type: vertical
    gap: "{token: spacing.itemGap}"
    padding: "{token: spacing.cardPadding}"
  styling:
    backgroundColor: "{token: backgrounds.surface}"
    borderLeft: "4px solid {token: text.link}"
    borderRadius: "{token: effects.borderRadius.md}"
  requiredAtoms:
    - Icon
    - Label
    - Heading
    - Paragraph
    - Link
  requiredTokens:
    - spacing.itemGap
    - spacing.cardPadding
    - backgrounds.surface
    - text.link
```

### 4. Identify Organisms (Page Sections)

Organisms combine molecules into complete sections:

**Examples:**
- NavigationSidebar (logo + navItems + footer)
- ClientInfoTable (multiple tableRows)
- InsightsCarousel (header + insightCards + navigation)
- TaxReportSection (heading + taxDetailCards + explanationCard)

**For each organism, extract:**
```yaml
organism:
  name: InsightsCarousel
  figmaNodeId: "4414:72845"
  composition:
    - element: SectionHeader
    - element: CarouselNavigation
    - molecules:
        - InsightCard (multiple)
  layout:
    type: vertical
    containerBackground: "{token: backgrounds.secondary}"
    containerPadding: "24px"
    cardGap: "16px"
  requiredMolecules:
    - InsightCard
  requiredAtoms:
    - ChevronIcon
    - Heading
    - Paragraph
```

### 5. Create Dependency Graph

Map dependencies to establish build order:

```yaml
dependencyGraph:
  atoms:  # Build first (no dependencies)
    - Icon
    - Badge
    - Button
    - Link
    - Label
    - Input
    - Divider

  molecules:  # Build second (depend on atoms)
    - NavItem: [Icon, Label]
    - StatusCard: [Icon, Badge, Label]
    - InsightCard: [Icon, Label, Paragraph, Link]
    - TaxDetailCard: [Icon, Badge, Paragraph]
    - TableRow: [Label, Link]

  organisms:  # Build third (depend on molecules)
    - NavigationSidebar: [NavItem, Divider]
    - GeneralInfoSection: [StatusCard]
    - ClientInfoTable: [TableRow]
    - InsightsCarousel: [InsightCard, Button]
    - TaxReportSection: [TaxDetailCard]
```

### 6. Generate Build Order

Create explicit build order:

```yaml
buildOrder:
  phase1_atoms:
    - { name: Icon, priority: 1 }
    - { name: Badge, priority: 2 }
    - { name: Button, priority: 3 }
    - { name: Link, priority: 4 }
    - { name: Label, priority: 5 }

  phase2_molecules:
    - { name: NavItem, priority: 1, requires: [Icon, Label] }
    - { name: StatusCard, priority: 2, requires: [Icon, Badge, Label] }
    - { name: InsightCard, priority: 3, requires: [Icon, Label, Link] }
    - { name: TaxDetailCard, priority: 4, requires: [Icon, Badge] }
    - { name: TableRow, priority: 5, requires: [Label, Link] }

  phase3_organisms:
    - { name: NavigationSidebar, priority: 1, requires: [NavItem] }
    - { name: GeneralInfoSection, priority: 2, requires: [StatusCard] }
    - { name: InsightsCarousel, priority: 3, requires: [InsightCard] }
    - { name: TaxReportSection, priority: 4, requires: [TaxDetailCard] }

  phase4_page:
    - { name: ClientDetailPage, requires: [all organisms] }
```

### 7. Create Inventory File

Save to `.figma-context/inventory.yaml`:

```yaml
# Component Inventory
# Generated: {timestamp}
# Source: {figma_url}

metadata:
  generatedAt: "{ISO timestamp}"
  figmaFileKey: "{file_key}"
  figmaNodeId: "{node_id}"
  totalComponents: {count}

atoms:
  - name: Icon
    figmaNodeId: "..."
    variants: [dashboard, planCodes, resources, ...]
    # ... full definition

  - name: Badge
    figmaNodeId: "..."
    variants: [success, warning, neutral]
    # ... full definition

  # ... all atoms

molecules:
  - name: InsightCard
    figmaNodeId: "..."
    requiredAtoms: [Icon, Label, Link]
    # ... full definition

  # ... all molecules

organisms:
  - name: NavigationSidebar
    figmaNodeId: "..."
    requiredMolecules: [NavItem]
    # ... full definition

  # ... all organisms

buildOrder:
  # ... as defined above

dependencyGraph:
  # ... as defined above
```

### 8. Present Inventory to Designer

---

**Kit:** I've analyzed your design and created a component inventory.

**Component Breakdown:**

**Atoms ({count})** - Smallest building blocks
{for each atom}
- {name} ({variant_count} variants)
{end}

**Molecules ({count})** - Combined elements
{for each molecule}
- {name} (uses: {required_atoms})
{end}

**Organisms ({count})** - Page sections
{for each organism}
- {name} (uses: {required_molecules})
{end}

**Build Order:**
I'll build these in dependency order—atoms first, then molecules, then organisms. Each component will be verified before I use it in the next level.

Does this breakdown look right? Any components I should split differently or combine?

---

## User Feedback

Allow designer to:
- **Rename components**: "Call that 'InfoBadge' instead of 'Badge'"
- **Split components**: "The StatusCard has two variants, treat them separately"
- **Combine components**: "Those three atoms are always used together"
- **Confirm**: "Looks good!"

Update inventory based on feedback.

## Output

```yaml
inventory_created: true
inventory_path: .figma-context/inventory.yaml
component_counts:
  atoms: {count}
  molecules: {count}
  organisms: {count}
  total: {count}
build_order_defined: true
confirmed_by_user: true
```

## Proceed

Continue to Step 3b to identify interactive elements within these components.
