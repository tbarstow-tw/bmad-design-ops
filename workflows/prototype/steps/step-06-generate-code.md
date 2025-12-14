---
stepNumber: 6
previousStep: step-05-choose-framework.md
nextStep: step-07-local-verify.md
method: atomic-construction
---

# Step 6: Generate Code (Atomic Construction)

## Goal

Build the prototype using **atomic construction**: atoms first, then molecules, then organisms. Each component uses ONLY extracted tokens and assets—never estimated values.

## CRITICAL: Atomic Construction Rules

1. **Build in dependency order** - Follow the build order from inventory
2. **Use ONLY extracted tokens** - Never hardcode colors, spacing, or typography
3. **Use ONLY extracted assets** - Never recreate icons or images
4. **Verify each component** - Screenshot compare before using in larger components
5. **Reference Figma node IDs** - Every component tracks its source

---

**Kit:** Now I'll build your prototype component by component, starting with the smallest pieces. Each component will use the exact values from your Figma design.

---

## Execution

### 1. Set Up Project Structure

```
{project_path}/
├── src/
│   ├── components/
│   │   ├── atoms/           # Smallest building blocks
│   │   ├── molecules/       # Combinations of atoms
│   │   ├── organisms/       # Page sections
│   │   └── index.ts         # Re-exports
│   ├── tokens/
│   │   └── index.ts         # Design token exports
│   ├── assets/
│   │   └── index.ts         # Asset path exports
│   ├── pages/
│   │   └── index.tsx        # Main page
│   └── app/                  # Next.js app directory
├── public/
│   ├── icons/               # Extracted icons
│   └── images/              # Extracted images
├── .figma-context/          # Figma data cache
├── tailwind.config.js       # Generated from tokens
└── package.json
```

### 2. Generate Token Files

Create `src/tokens/index.ts` from extracted tokens:

```typescript
// Auto-generated from Figma tokens
// Source: {figma_url}
// Generated: {timestamp}
// DO NOT EDIT MANUALLY

export const colors = {
  // Backgrounds
  navy: '#1e2a4a',           // figmaNodeId: 123:456
  periwinkle: '#edf0f8',     // figmaNodeId: 123:457
  surface: '#ffffff',        // figmaNodeId: 123:458
  cream: '#f9f8f6',          // figmaNodeId: 123:459

  // Text
  textPrimary: '#262429',    // figmaNodeId: 123:460
  textSecondary: '#6b7280',  // figmaNodeId: 123:461
  textLink: '#496eb6',       // figmaNodeId: 123:462

  // Status
  success: '#3a8038',        // figmaNodeId: 123:463
  successBg: '#eaf6ea',      // figmaNodeId: 123:464
  warning: '#86590e',        // figmaNodeId: 123:465
  warningBg: '#fcf3e3',      // figmaNodeId: 123:466
} as const;

export const typography = {
  headingXl: {
    fontFamily: "'Frank Ruhl Libre', serif",
    fontSize: '32px',
    fontWeight: '400',
    lineHeight: '1.2',
  },
  // ... all typography styles
} as const;

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
} as const;
```

### 3. Build Atoms (Phase 1)

For EACH atom in the build order:

#### 3.1 Get Exact Figma Data

```
mcp__figma__get_design_context
  fileKey: {file_key}
  nodeId: {atom_figma_node_id}
```

#### 3.2 Extract Component Properties

Parse the response for EXACT values:
- Dimensions (width, height)
- Colors (from fills, strokes)
- Typography (from text nodes)
- Spacing (from auto-layout)
- Effects (shadows, borders)

#### 3.3 Generate Component

**Example: Badge Atom**

```typescript
// src/components/atoms/Badge.tsx
// Figma source: nodeId 123:456
// Generated: {timestamp}

import { colors, typography, spacing } from '@/tokens';

interface BadgeProps {
  variant: 'success' | 'warning' | 'neutral';
  children: React.ReactNode;
  icon?: React.ReactNode;
}

const variantStyles = {
  success: {
    backgroundColor: colors.successBg,  // #eaf6ea from Figma
    color: colors.success,              // #3a8038 from Figma
  },
  warning: {
    backgroundColor: colors.warningBg,  // #fcf3e3 from Figma
    color: colors.warning,              // #86590e from Figma
  },
  neutral: {
    backgroundColor: '#e5e7eb',
    color: colors.textPrimary,
  },
};

export function Badge({ variant, children, icon }: BadgeProps) {
  const styles = variantStyles[variant];

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-bold"
      style={{
        backgroundColor: styles.backgroundColor,
        color: styles.color,
      }}
    >
      {icon}
      {children}
    </span>
  );
}
```

#### 3.4 Verify Atom

Before proceeding to next atom:
1. Render component in isolation
2. Compare to Figma node screenshot
3. Fix any discrepancies
4. Mark as verified in inventory

```yaml
atomVerification:
  component: Badge
  figmaNodeId: "123:456"
  verified: true
  verifiedAt: "{timestamp}"
  discrepancies: []
```

### 4. Build Molecules (Phase 2)

For EACH molecule in the build order:

#### 4.1 Get Exact Figma Data

```
mcp__figma__get_design_context
  fileKey: {file_key}
  nodeId: {molecule_figma_node_id}
```

#### 4.2 Compose Using Verified Atoms

**Example: InsightCard Molecule**

```typescript
// src/components/molecules/InsightCard.tsx
// Figma source: nodeId 4414:72851
// Composed of: Icon, Badge, Link atoms
// Generated: {timestamp}

import { colors, spacing } from '@/tokens';
import { icons } from '@/assets';

interface InsightCardProps {
  title: string;
  description: string;
  onLearnMore: () => void;
}

// Lightning bolt icon - EXACT from Figma asset 544357d2-7b67-43ea-912d-7ced7bbfa62b
const LightningBoltIcon = () => (
  <svg width="14" height="18" viewBox="0 0 14 18" fill="none">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.30064 0.0463346C8.71692..."
      fill={colors.textLink}  // #496eb6 from Figma
    />
  </svg>
);

export function InsightCard({ title, description, onLearnMore }: InsightCardProps) {
  return (
    <div
      className="bg-white rounded-lg p-5 w-[320px] flex flex-col shadow-sm"
      style={{
        borderLeft: `4px solid ${colors.textLink}`,  // Exact from Figma
      }}
    >
      {/* INSIGHT label - exact styling from Figma */}
      <div className="flex items-center gap-2 text-xs font-bold mb-2 tracking-wide"
           style={{ color: colors.textLink }}>
        <LightningBoltIcon />
        <span>INSIGHT</span>
      </div>

      <h4 className="font-bold text-sm mb-2 leading-tight"
          style={{ color: colors.textPrimary }}>
        {title}
      </h4>

      <p className="text-sm flex-1 leading-relaxed"
         style={{ color: colors.textSecondary }}>
        {description}
      </p>

      <button
        onClick={onLearnMore}
        className="font-bold mt-3 text-left hover:underline text-sm"
        style={{ color: colors.textLink }}
      >
        Learn more
      </button>
    </div>
  );
}
```

#### 4.3 Verify Molecule

Before proceeding:
1. Render component in isolation
2. Compare to Figma node screenshot
3. Verify all atoms render correctly within molecule
4. Fix any discrepancies
5. Mark as verified

### 5. Build Organisms (Phase 3)

For EACH organism in the build order:

#### 5.1 Compose Using Verified Molecules

**Example: InsightsCarousel Organism**

```typescript
// src/components/organisms/InsightsCarousel.tsx
// Figma source: nodeId 4414:72845
// Composed of: InsightCard molecules
// Generated: {timestamp}

import { useState } from 'react';
import { InsightCard } from '@/components/molecules/InsightCard';
import { colors } from '@/tokens';

interface Insight {
  title: string;
  description: string;
}

interface InsightsCarouselProps {
  insights: Insight[];
  onLearnMore: (index: number) => void;
}

export function InsightsCarousel({ insights, onLearnMore }: InsightsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div
      className="rounded-lg p-6"
      style={{ backgroundColor: colors.periwinkle }}  // #edf0f8 from Figma
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-frank text-xl" style={{ color: colors.textPrimary }}>
            Estate plan insights
          </h2>
          <p className="text-sm" style={{ color: colors.textSecondary }}>
            Utilize these Insights as a conversation starter with your client.
          </p>
        </div>

        {/* Navigation buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
            disabled={currentIndex === 0}
            className="w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center"
          >
            {/* ChevronLeft - from assets */}
          </button>
          <button
            onClick={() => setCurrentIndex(Math.min(insights.length - 1, currentIndex + 1))}
            disabled={currentIndex >= insights.length - 1}
            className="w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center"
          >
            {/* ChevronRight - from assets */}
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="flex gap-4 overflow-hidden">
        <div
          className="flex gap-4 transition-transform duration-300"
          style={{ transform: `translateX(-${currentIndex * 336}px)` }}
        >
          {insights.map((insight, i) => (
            <InsightCard
              key={i}
              title={insight.title}
              description={insight.description}
              onLearnMore={() => onLearnMore(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
```

#### 5.2 Verify Organism

Before composing into page:
1. Render organism in isolation
2. Compare to Figma section screenshot
3. Verify all molecules render correctly
4. Test interactions work
5. Mark as verified

### 6. Compose Page (Phase 4)

Only after ALL organisms are verified:

```typescript
// src/app/page.tsx
// Figma source: nodeId {root_node_id}
// Composed of all verified organisms
// Generated: {timestamp}

import { NavigationSidebar } from '@/components/organisms/NavigationSidebar';
import { TopNav } from '@/components/organisms/TopNav';
import { GeneralInfoSection } from '@/components/organisms/GeneralInfoSection';
import { ClientInfoTable } from '@/components/organisms/ClientInfoTable';
import { InsightsCarousel } from '@/components/organisms/InsightsCarousel';
import { TaxReportSection } from '@/components/organisms/TaxReportSection';
// ... all organisms

export default function ClientDetailPage() {
  // Page state and handlers...

  return (
    <div className="flex h-screen" style={{ backgroundColor: colors.cream }}>
      <NavigationSidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav />

        <div className="flex-1 overflow-auto px-8 py-4">
          <GeneralInfoSection />
          <ClientInfoTable />
          <InsightsCarousel insights={insights} onLearnMore={handleLearnMore} />
          <TaxReportSection />
          {/* ... */}
        </div>
      </div>
    </div>
  );
}
```

### 7. Progress Tracking

Show progress throughout:

---

**Kit:**

**Phase 1: Atoms** ({completed}/{total})
{for each atom}
- {verified ? '✅' : '🔄'} {name}
{end}

**Phase 2: Molecules** ({completed}/{total})
{for each molecule}
- {verified ? '✅' : '🔄'} {name}
{end}

**Phase 3: Organisms** ({completed}/{total})
{for each organism}
- {verified ? '✅' : '🔄'} {name}
{end}

**Phase 4: Page Composition**
- {composed ? '✅' : '⏳'} Final page assembly

---

## Completion

---

**Kit:** Prototype built using atomic construction!

**Components created:**
- Atoms: {atom_count} (all verified)
- Molecules: {molecule_count} (all verified)
- Organisms: {organism_count} (all verified)
- Pages: 1

**Key files:**
- `src/tokens/index.ts` - Design tokens
- `src/components/` - All components
- `src/app/page.tsx` - Main page

Every value in this code comes directly from your Figma design. No estimations, no approximations.

---

## Output

```yaml
generated:
  path: {project_path}
  atoms: {count}
  molecules: {count}
  organisms: {count}
  pages: 1

verification:
  atoms_verified: {count}
  molecules_verified: {count}
  organisms_verified: {count}
  all_verified: true

tokens_used: true
assets_used: true
no_hardcoded_values: true

ready_for_verify: true
```

## Anti-Patterns (NEVER DO)

1. **Never skip atom verification** - Build AND verify before using in molecules
2. **Never hardcode colors** - Always reference token variables
3. **Never recreate assets** - Always use extracted files
4. **Never estimate spacing** - Always use token values
5. **Never build top-down** - Always atoms → molecules → organisms

## Proceed

Continue to Step 7 for full page visual verification.
