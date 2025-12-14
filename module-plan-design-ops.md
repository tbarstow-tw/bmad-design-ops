---
moduleName: design-ops
displayName: Design Ops
createdDate: 2025-12-14
author: Tyler
stepsCompleted:
  - step-01-init
  - step-02-concept
  - step-03-components
  - step-04-structure
  - step-05-config
  - step-06-agents
  - step-07-workflows
  - step-08-installer
  - step-09-documentation
  - step-10-roadmap
  - step-11-validate
status: complete
completionDate: 2025-12-14
inputDocuments: []
category: Design Tools / Operations
moduleType: Complex Module (parent with sub-modules)
---

# Module Plan: Design Ops

## Context & Background

This module enables a comprehensive design operations platform with bidirectional flow between Figma and code — from pixel-perfect prototypes to design system management to component library synchronization.

### Prior Discovery

The concept emerged from a working session where we successfully:
1. Created a **figma-svc-bridge MCP server** that connects Claude Code to a Figma plugin via WebSocket
2. Integrated the **official Figma MCP** for reading design context (node IDs, colors, text, structure)
3. Demonstrated **live design modifications** - reading a frame and updating colors/text in real-time

### Key Technical Assets Already Available

- `figma-svc-bridge` MCP server at `/Users/tyler/dev/mcp/figma-svc-bridge/`
- `figma-svc` Claude skill at `~/.claude/skills/figma-svc/`
- Official Figma MCP for design context retrieval
- Vercel CLI for deployment (already in allowed tools)

---

## Module Concept

**Module Name:** Design Ops
**Module Code:** design-ops
**Category:** Design Tools / Operations
**Type:** Complex Module (parent with sub-modules)

**Purpose Statement:**
A comprehensive design operations platform that enables bidirectional flow between Figma and code — from pixel-perfect prototypes to design system management to component library synchronization. Bridges the gap between design and development with Claude Code as the orchestration layer.

**Target Audience:**

- Primary: Designers (non-technical, need extremely simple workflows)
- Secondary: Developers, Design System maintainers

---

## Module Structure

```
design-ops/
├── prototype/           # Figma → interactive prototype → Vercel
├── sync-to-figma/       # Code changes → update Figma source
├── design-system/       # Create & maintain design tokens + docs
└── component-sync/      # Figma components ↔ code components
```

---

## Sub-Module Overview

### 1. prototype
**Primary Workflow:** `prototype`
- Analyze selected Figma frame
- Identify all interactive elements
- Walk designer through interaction choices conversationally
- Generate fully functional prototype code (React/HTML)
- Deploy to Vercel with Git repo for collaboration
- Near pixel-perfect visual fidelity

### 2. sync-to-figma
**Primary Workflow:** `sync-to-figma`
- Analyze prototype changes (from feedback, developer forks, etc.)
- Diff against original Figma source
- Push updates back to Figma via figma-svc-bridge
- Keep Figma as source of truth, updated with prototype learnings

### 3. design-system
**Primary Workflows:** `design-system-create`, `design-system-maintain`
- Audit existing Figma files — find patterns, inconsistencies
- Extract design tokens — colors, typography, spacing, shadows → JSON/CSS variables
- Create component inventory — map what exists
- Generate documentation — auto-document the system
- Detect drift between Figma and code
- Propagate changes bidirectionally

### 4. component-sync
**Primary Workflow:** `component-sync`
- Map Figma components ↔ code components
- Sync changes bidirectionally
- Figma component updates → code component updates
- Code improvements → Figma updates (via bridge)

---

## Scope Definition

**In Scope:**
- Analyze Figma frames, identify interactive elements
- Conversational interaction definition for prototypes
- Generate and deploy pixel-perfect prototypes
- Sync prototype changes back to Figma source file
- Git repo generation for collaboration (fork/merge workflow)
- Mock data support for realistic prototypes (forms, tables, etc.)
- Design system creation from existing Figma files
- Design token extraction and documentation
- Design system maintenance and drift detection
- Component library synchronization (Figma ↔ code)

**Out of Scope:**
- Real production backend/API integration (but mock APIs supported)
- Authentication system integration
- Production database connections

---

## Success Criteria

- Designer can create production-quality prototype from Figma URL in one workflow session
- Prototype is visually indistinguishable from the Figma design
- Interactive elements work as specified by designer
- Changes flow bidirectionally — prototype ↔ Figma stay in sync
- Design system is extractable, documentable, and maintainable
- Component library stays synchronized across Figma and code
- Non-technical designers can use all workflows through conversation
- Generated code is in Git repos that others can clone/modify/redeploy

---

## Component Architecture

### Architectural Decisions

#### Design Context Persistence (Option B: Structured Cache in Prototype Repo)

Extracted Figma design information is stored within each generated prototype repository:

```
my-prototype/
├── .figma-context/
│   ├── manifest.json           # Index of all frames, URLs, sync times
│   ├── frames/
│   │   ├── 242-5808.json       # Full design context for frame
│   │   ├── 242-5820.json       # Another frame from same file
│   │   └── ...
│   └── assets/                 # Downloaded images, icons
├── src/
│   ├── pages/
│   │   ├── Dashboard.tsx       # Generated from 242-5808
│   │   └── Settings.tsx        # Generated from 242-5820
│   └── ...
└── package.json
```

**Manifest structure:**
```json
{
  "figmaFileKey": "ZiHGs3LJoOXBocrr5RZUOx",
  "figmaFileName": "App Design v2",
  "frames": [
    {
      "nodeId": "242:5808",
      "name": "Dashboard",
      "generatedFile": "src/pages/Dashboard.tsx",
      "extractedAt": "2025-12-14T...",
      "lastSynced": "2025-12-14T..."
    }
  ]
}
```

**Frame context files contain:**
- Full node tree structure with IDs
- All text content with node IDs (for updating)
- Colors/fills with node IDs
- Interactive element mapping (buttons, links, inputs)
- Component instances and variants
- Asset references and download URLs

**Benefits:**
- Enables iterative tweaks by referencing original node IDs
- Supports multiple frames with clear organization
- Persists across sessions (designer can return tomorrow)
- Foundation for sync-to-figma diffing
- Version controlled with the prototype

---

### Agents (3 planned)

1. **Design Ops Orchestrator** - Main interface for designers
   - Type: Primary
   - Role: Routes designers to appropriate workflows, translates between design/dev concepts, maintains approachable conversational tone for non-technical users

2. **Prototype Builder** - Figma → interactive prototype specialist
   - Type: Specialist
   - Role: Analyzes Figma frames, identifies interactive elements, guides interaction definition through simple questions, generates production-quality code

3. **Design System Architect** - Design tokens and consistency expert
   - Type: Specialist
   - Role: Audits Figma files for patterns/inconsistencies, extracts design tokens, detects drift between Figma and code, maintains documentation

### Workflows (5 planned)

1. **prototype** - Create interactive prototype from Figma
   - Type: Interactive
   - Primary user: Designers
   - Key output: Deployed Vercel prototype with Git repo and `.figma-context/`
   - Sub-module: prototype/

2. **sync-to-figma** - Push prototype changes back to Figma
   - Type: Action
   - Primary user: Designers (after prototype feedback)
   - Key output: Updated Figma source file
   - Sub-module: sync-to-figma/

3. **design-system-create** - Extract design system from Figma
   - Type: Document + Action
   - Primary user: Design System maintainers
   - Key output: Design tokens (JSON/CSS) + documentation
   - Sub-module: design-system/

4. **design-system-maintain** - Detect and resolve design drift
   - Type: Interactive
   - Primary user: Design System maintainers
   - Key output: Sync report + applied fixes
   - Sub-module: design-system/

5. **component-sync** - Bidirectional component synchronization
   - Type: Action
   - Primary user: Developers, Design System maintainers
   - Key output: Updated components (Figma or code)
   - Sub-module: component-sync/

### Tasks (4 planned)

1. **figma-context-fetch** - Retrieve and cache design context from Figma URL
   - Used by: All workflows
   - Wraps Figma MCP, stores to `.figma-context/`

2. **design-token-extract** - Parse Figma styles into token format
   - Used by: design-system-create, prototype
   - Outputs JSON/CSS variables

3. **vercel-deploy** - Deploy generated code to Vercel
   - Used by: prototype
   - Creates project, deploys, returns shareable URL

4. **diff-figma-code** - Compare Figma design state vs code implementation
   - Used by: sync-to-figma, design-system-maintain
   - Reads `.figma-context/`, compares to current code/Figma state

### Component Integration

- **Agent Collaboration**: Orchestrator routes to specialists; Prototype Builder can hand off to Design System Architect for token extraction from prototyped designs
- **Workflow Dependencies**: `sync-to-figma` depends on `prototype` output (needs `.figma-context/`); `design-system-maintain` uses output from `design-system-create`
- **Task Usage**: All workflows use `figma-context-fetch`; `prototype` uses `vercel-deploy`; sync workflows use `diff-figma-code`
- **Data Flow**: Figma MCP → figma-context-fetch → `.figma-context/` → workflows → figma-svc-bridge (for writes)

### Development Priority

**Phase 1 (MVP):**
- Design Ops Orchestrator agent
- `prototype` workflow
- `figma-context-fetch` task
- `vercel-deploy` task

**Phase 2 (Bidirectional Sync):**
- Prototype Builder specialist agent
- `sync-to-figma` workflow
- `diff-figma-code` task

**Phase 3 (Design System Platform):**
- Design System Architect agent
- `design-system-create` workflow
- `design-system-maintain` workflow
- `component-sync` workflow
- `design-token-extract` task

---

## Module Structure

**Module Type:** Standard/Complex Hybrid (Standard by component count, sub-module organization)
**Location:** bmad-custom-modules-src/design-ops

**Directory Structure Created:**
- agents/
- workflows/
  - prototype/steps/
  - sync-to-figma/steps/
  - design-system-create/steps/
  - design-system-maintain/steps/
  - component-sync/steps/
- tasks/
- templates/figma-context/
- data/
- _module-installer/
- README.md (placeholder)

**Rationale for Type:**
Standard by component count (3 agents, 5 workflows, 4 tasks) but organized with sub-module structure to cleanly separate the 4 capability areas (prototype, sync-to-figma, design-system, component-sync). External integrations (Figma MCP, figma-svc-bridge, Vercel CLI) add complexity but are well-encapsulated in tasks.

---

## Configuration Planning

### Design Philosophy
Minimal install-time configuration for non-technical designers. Most choices are made conversationally during workflows, not upfront.

### Required Configuration Fields

1. **prototype_output_path**
   - Type: INTERACTIVE
   - Purpose: Default location for generated prototype projects
   - Default: `~/prototypes`
   - Input Type: text
   - Prompt: "Where should prototype projects be created?"

2. **module_version**
   - Type: STATIC
   - Purpose: Track installed version
   - Default: `1.0.0`

### Installation Questions Flow

1. "Where should prototype projects be created?" (with sensible default)

That's it - one question for a frictionless install.

### Workflow-Time Decisions (Not Install Config)

These choices are made conversationally during workflows:
- Framework (React/Vue/HTML) - asked by Prototype Builder
- Styling approach (Tailwind/CSS) - asked by Prototype Builder
- Deploy target (Vercel/Netlify/local) - asked during prototype workflow
- Git repo creation - asked during prototype workflow
- Design token format (JSON/CSS variables) - asked during design-system-create

### Result Configuration Structure

The module.yaml will generate:
- Module configuration at: `.bmad/design-ops/config.yaml`
- User settings stored as:
  ```yaml
  prototype_output_path: ~/prototypes
  module_version: 1.0.0
  ```

### Rationale
Target users are non-technical designers. They shouldn't need to understand "frameworks" or "CSS-in-JS" during installation. The conversational approach lets agents explain choices in context when they matter.

---

## Agents Created

1. **Sage** - Design Operations Guide
   - File: `agents/design-ops-orchestrator.yaml`
   - Type: Primary (orchestrator)
   - Features: Embedded help prompt, routes to all workflows
   - Structure:
     - Sidecar: No
     - Prompts: 1 (help-overview)
     - Workflows: Routes to all 5 workflows

2. **Kit** - Prototype Specialist
   - File: `agents/prototype-builder.yaml`
   - Type: Specialist
   - Features: Frame analysis, interaction definition, preview generation
   - Structure:
     - Sidecar: No
     - Prompts: 3 (analyze-frame, define-interactions, generate-preview)
     - Workflows: prototype

3. **Atlas** - Design System Architect
   - File: `agents/design-system-architect.yaml`
   - Type: Specialist
   - Features: Style auditing, token extraction, drift detection
   - Structure:
     - Sidecar: No
     - Prompts: 3 (audit-styles, extract-tokens, detect-drift)
     - Workflows: design-system-create, design-system-maintain

## Workflow Placeholders Created

All workflow folders have README.md files with:
- Purpose and flow documentation
- Key outputs defined
- Tasks to be used
- Implementation phase noted

---

## Workflow Plans Reviewed

### For Agent Sage (Orchestrator):
- Routes to all workflows via menu

### For Agent Kit (Prototype Builder):

1. **prototype**
   - Location: workflows/prototype/
   - Status: Plan reviewed and ready for implementation
   - Trigger: `[P]` from Sage or direct
   - Implementation: Use create-workflow workflow
   - Phase: MVP (Phase 1)

### For Agent Atlas (Design System Architect):

2. **design-system-create**
   - Location: workflows/design-system-create/
   - Status: Plan reviewed and ready for implementation
   - Trigger: via `[D]` menu
   - Implementation: Use create-workflow workflow
   - Phase: Phase 3

3. **design-system-maintain**
   - Location: workflows/design-system-maintain/
   - Status: Plan reviewed and ready for implementation
   - Trigger: via `[D]` menu
   - Implementation: Use create-workflow workflow
   - Phase: Phase 3

### Shared Workflows:

4. **sync-to-figma**
   - Location: workflows/sync-to-figma/
   - Status: Plan reviewed and ready for implementation
   - Trigger: `[S]` from Sage
   - Implementation: Use create-workflow workflow
   - Phase: Phase 2

5. **component-sync**
   - Location: workflows/component-sync/
   - Status: Plan reviewed and ready for implementation
   - Trigger: `[C]` from Sage
   - Implementation: Use create-workflow workflow
   - Phase: Phase 3

---

## Installer Configuration

### Install Configuration

- File: `module.yaml`
- Module code: `design-ops`
- Default selected: false
- Configuration fields: 2 (1 interactive, 1 static)

### Custom Logic

- installer.js: Created
- Custom setup:
  - Checks MCP dependencies (Figma MCP, figma-svc-bridge)
  - Creates prototype output directory
  - Verifies Vercel CLI (optional)
  - Provides helpful setup guidance if deps missing

### Installation Process

1. User runs: `bmad install design-ops`
2. Installer checks MCP dependencies
3. Installer asks: "Where should prototype projects be created?"
4. Creates prototype output directory
5. Checks for Vercel CLI
6. Creates: `.bmad/design-ops/`
7. Generates: `config.yaml` with user settings

### Dependencies Declared

**Required:**
- figma (Official Figma MCP) - for reading design context
- figma-svc-bridge - for writing to Figma via plugin

**Optional:**
- vercel-cli - for prototype deployment

### Validation

- ✅ YAML syntax valid
- ✅ All fields defined
- ✅ Paths use proper templates
- ✅ Custom logic ready (installer.js)
- ✅ Dependencies documented

---

## Documentation

### README.md Created
- Location: `design-ops/README.md`
- Status: Complete

### Sections Included
- Overview with value proposition
- Installation instructions
- Prerequisites (MCP dependencies)
- Components table (agents, workflows, tasks)
- Quick start guide
- Module structure diagram
- Configuration details
- How it works (design context persistence)
- Usage examples (prototype, design system)
- Development status checklist
- Implementation roadmap
- Requirements
- Module details table

### Content Highlights
- Designer-friendly language throughout
- Conversational examples showing agent interactions
- Clear explanation of `.figma-context/` persistence
- Honest development status (structure complete, workflows pending)
- Phase-based roadmap

---

## Development Roadmap

### TODO.md Created
- Location: `design-ops/TODO.md`
- Phases defined: 4
- Immediate tasks prioritized

### Next Steps Priority Order

1. **figma-context-fetch task** — Foundation for all workflows
2. **vercel-deploy task** — Enables prototype deployment
3. **prototype workflow** — Core value proposition (MVP)
4. **Test MCP integrations** — Ensure Figma MCP and bridge work

### Phase Summary

| Phase | Focus | Priority |
|-------|-------|----------|
| Phase 1 | MVP (prototype workflow) | Critical |
| Phase 2 | Bidirectional sync | Medium |
| Phase 3 | Design system platform | Low |
| Phase 4 | Polish and launch | Low |

### Quick Reference Commands

- `/bmad:bmb:workflows:create-workflow` — Create workflow implementations
- `bmad install design-ops` — Test installation
- `/bmad:design-ops:agents:design-ops-orchestrator` — Start primary agent

### Development Notes

- MCP dependencies must be configured before testing
- figma-svc plugin must be running for write operations
- `.figma-context/` schema is critical — don't change without updating workflows
- Test with simple Figma frames first, then complex

---

## Validation Results

### Date Validated
2025-12-14

### Validation Checklist

- [x] Structure: Complete (all directories and files created)
- [x] Configuration: Valid (module.yaml, installer.js)
- [x] Components: Ready (3 agents defined, 5 workflow plans)
- [x] Documentation: Complete (README.md, TODO.md)
- [x] Integration: Verified (paths consistent, no circular deps)

### Issues Found and Resolved
None — module passed all validation checks.

### Warnings
- Tasks folder empty (expected — implementation pending per roadmap)

### Final Status
**Ready for testing and implementation**

### Next Steps

1. Implement `figma-context-fetch` task (foundation)
2. Implement `vercel-deploy` task
3. Implement `prototype` workflow using create-workflow
4. Test end-to-end with real Figma URL

---

## Module Creation Complete

**Created:** 2025-12-14
**Status:** Structure complete, ready for workflow implementation
**Steps Completed:** 11/11
