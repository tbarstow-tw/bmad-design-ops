---
stepNumber: 7b
previousStep: step-07-local-verify.md
nextStep: step-08-deploy.md
agent: design-critic
model: opus
---

# Step 7b: Design Critique Loop

## Goal

Final verification that the composed page matches the Figma design. Since components were built atomically with verification at each level, this step should only catch **layout and composition issues**—not individual component styling problems.

## Context: Why This Step Should Find Few Issues

If the atomic construction process was followed correctly:
- ✅ All tokens extracted from Figma (exact colors, typography, spacing)
- ✅ All assets downloaded from Figma (exact icons, images)
- ✅ Each atom verified against Figma before use
- ✅ Each molecule verified against Figma before use
- ✅ Each organism verified against Figma before use

**Issues found at this stage indicate:**
1. Layout/positioning problems between organisms
2. Page-level spacing issues
3. Responsive behavior differences
4. Animation/transition timing
5. OR: Earlier verification steps were skipped (workflow violation)

---

**Kit:** Now let me have Pixel, our design critic, do a final review. Since we built everything atomically with verification at each step, this should just be checking the overall composition...

---

## Execution

### 1. Gather Comparison Materials

```yaml
critiqueInputs:
  figmaScreenshot:
    source: "mcp__figma__get_screenshot"
    nodeId: "{node_id}"
    fileKey: "{file_key}"

  implementationScreenshot:
    source: "playwright"
    path: "{project_path}/screenshot-preview.png"
    viewport: "1440x900"

  componentManifest:
    source: "{project_path}/.figma-context/inventory.yaml"
    verificationStatus: "all components verified"

  tokenManifest:
    source: "{project_path}/.figma-context/tokens/"
    status: "all tokens extracted"

  assetManifest:
    source: "{project_path}/.figma-context/assets/manifest.json"
    status: "all assets downloaded"
```

### 2. Invoke Design Critic

Spawn the design-critic agent with opus model:

```
Task: design-critic
Model: opus
Subagent Type: general-purpose

Prompt:
You are Pixel, the design fidelity critic. Perform a final composition review.

## Context

This prototype was built using ATOMIC CONSTRUCTION:
- All design tokens were extracted from Figma
- All assets were downloaded from Figma
- Each component (atom, molecule, organism) was verified individually

Your job is to check the FINAL COMPOSITION—how the verified components
are arranged together on the page.

## What You're Looking For

EXPECTED to be correct (verified during atomic construction):
- Individual component styling (colors, typography, borders)
- Icon appearances (exact Figma assets used)
- Component internal spacing

CHECK these composition-level concerns:
- Spacing BETWEEN sections/organisms
- Page-level layout (sidebar width, content area sizing)
- Section ordering and hierarchy
- Overall page background
- Header/navigation positioning
- Scroll behavior

## Inputs

### Figma Screenshot
[Attached]

### Implementation Screenshot
Read from: {project_path}/screenshot-preview.png

### Verification Status
All components were verified during atomic construction.

## Instructions

1. Compare the two screenshots at the COMPOSITION level
2. Note any layout/positioning differences
3. Categorize issues:
   - LAYOUT: Section positioning, spacing between organisms
   - SIZING: Sidebar width, content area constraints
   - ORDERING: Section sequence on page
   - SCROLL: Content overflow behavior

If you find COMPONENT-LEVEL issues (colors, typography, borders within a
component), flag this as a WORKFLOW VIOLATION—it means atomic verification
was skipped.

Return a YAML report focused on composition.
```

### 3. Process Critique Results

Parse the report:

```yaml
compositionReview:
  iteration: 1
  layoutIssues: {count}
  sizingIssues: {count}
  orderingIssues: {count}
  workflowViolations: {count}  # Should be 0
  verdict: APPROVED | NEEDS_LAYOUT_FIXES | WORKFLOW_VIOLATION
```

### 4. Handle Layout Issues

If `layoutIssues > 0`:

---

**Kit:** Pixel found {count} layout issues. These are composition-level adjustments...

**Layout Issues:**
{for each issue}
- **{section}**: {description}
  - Expected: {expected}
  - Actual: {actual}
  - Fix: {suggested_fix}
{end}

---

Apply layout fixes:
1. Adjust organism positioning
2. Update page-level spacing
3. Fix section ordering if needed
4. Re-screenshot and verify

### 5. Handle Workflow Violations

If `workflowViolations > 0`:

---

**Kit:** Pixel found component-level issues that should have been caught during atomic construction. This indicates verification steps were skipped.

**Workflow Violations:**
{for each violation}
- **Component**: {name}
- **Issue**: {description}
- **Should have been caught**: Step 6 ({atom|molecule|organism} verification)
{end}

**Recommendation:** Return to Step 6 and properly verify each component before re-composing the page.

---

### 6. Verdict Check

```
IF workflowViolations > 0:
    verdict = WORKFLOW_VIOLATION
    → Return to Step 6 for proper atomic verification

ELSE IF layoutIssues > 0:
    → Apply layout fixes
    → Re-screenshot
    → Re-invoke critic (quick recheck)

ELSE IF layoutIssues == 0 AND workflowViolations == 0:
    verdict = APPROVED
    → Proceed to Step 8 (Deploy)
```

### 7. Loop Termination

The loop terminates when:

1. **All layout issues resolved** - Composition matches Figma
2. **User approves exceptions** - Minor differences accepted
3. **Max iterations reached** - After 3 cycles, force user decision

```yaml
maxIterations: 3  # Fewer than before - should find less issues
terminationReason: all_resolved | user_approved | max_iterations | workflow_violation
```

## Success

When verdict = APPROVED:

---

**Kit:** Final composition review complete!

Pixel has verified the page composition matches the Figma design.

**Final Report:**
- Layout issues found: 0
- Workflow violations: 0
- Iterations completed: {iteration}

**Verification Chain:**
- ✅ Tokens extracted from Figma
- ✅ Assets downloaded from Figma
- ✅ Atoms built and verified
- ✅ Molecules built and verified
- ✅ Organisms built and verified
- ✅ Page composition verified

Ready to deploy your prototype!

---

## Output

```yaml
critiqueComplete:
  iterations: {number}
  layoutIssuesResolved: {number}
  workflowViolations: 0
  verdict: APPROVED

  verificationChain:
    tokensExtracted: true
    assetsDownloaded: true
    atomsVerified: true
    moleculesVerified: true
    organismsVerified: true
    compositionVerified: true

ready_for_deploy: true
```

## What's Different from Old Approach

**Old Approach (before atomic construction):**
- Critique found MANY issues (colors, typography, icons, spacing)
- Multiple iteration loops to fix component-level problems
- Often claimed false fidelity percentages

**New Approach (with atomic construction):**
- Critique should find FEW issues (only layout/composition)
- Component-level issues indicate workflow violation
- Verified at each level, so final check is quick

## Workflow Violation Recovery

If workflow violations are found:

1. **Do NOT try to fix them here** - That's patching, not proper construction
2. **Return to Step 6** - Rebuild with proper atomic verification
3. **Document what was skipped** - Improve process for next time

```yaml
workflowViolationRecovery:
  action: RETURN_TO_STEP_6
  reason: "Component-level issues indicate atoms/molecules were not properly verified"
  components_to_reverify:
    - {list of components with issues}
```

## Proceed

When approved, continue to step-08-deploy.md
