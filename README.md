# Design Ops

A comprehensive design operations platform that enables bidirectional flow between Figma and code — from pixel-perfect prototypes to design system management to component library synchronization.

## Overview

This module provides:

- **Prototype Generation** — Transform Figma frames into fully interactive, deployed prototypes with pixel-perfect visual fidelity
- **Bidirectional Sync** — Push prototype learnings back to Figma source files, keeping designs up to date
- **Design System Extraction** — Audit Figma files and extract design tokens (colors, typography, spacing) into documented systems
- **Component Synchronization** — Keep Figma components and code components in harmony

**Target Audience:** Designers (primary), Developers, Design System maintainers

## Installation

Install the module using BMAD:

```bash
bmad install design-ops
```

The installer will:
1. Check for required MCP dependencies (Figma MCP, figma-svc-bridge)
2. Ask where to create prototype projects
3. Set up the module structure

### Prerequisites

**Required:**
- [Figma MCP](https://mcp.figma.com) — For reading design context from Figma
- [figma-svc-bridge](https://github.com/your-repo/figma-svc-bridge) — For writing changes back to Figma

**Optional:**
- [Vercel CLI](https://vercel.com/cli) — For automatic prototype deployment

## Components

### Agents (3)

| Agent | Name | Role |
|-------|------|------|
| 🎨 **Design Ops Orchestrator** | Sage | Routes designers to workflows, translates design/dev concepts |
| 🛠️ **Prototype Builder** | Kit | Analyzes Figma, guides interaction definition, generates prototypes |
| 📐 **Design System Architect** | Atlas | Audits styles, extracts tokens, detects design drift |

### Workflows (5)

| Workflow | Purpose | Phase |
|----------|---------|-------|
| `prototype` | Figma → interactive prototype → Vercel | MVP |
| `sync-to-figma` | Push prototype changes back to Figma | Phase 2 |
| `design-system-create` | Extract design tokens from Figma | Phase 3 |
| `design-system-maintain` | Detect and resolve design drift | Phase 3 |
| `component-sync` | Bidirectional Figma ↔ code sync | Phase 3 |

### Tasks (4)

- `figma-context-fetch` — Retrieve and cache Figma design data
- `design-token-extract` — Parse Figma styles into token format
- `vercel-deploy` — Deploy generated code to Vercel
- `diff-figma-code` — Compare Figma state vs code implementation

## Quick Start

### 1. Start with Sage (recommended for new users)

```
/bmad:design-ops:agents:design-ops-orchestrator
```

Sage will guide you through available options in plain language.

### 2. Or jump straight to prototyping with Kit

```
/bmad:design-ops:agents:prototype-builder
```

### 3. Create your first prototype

1. Open your Figma file and select a frame
2. Copy the Figma URL (with the frame selected)
3. Run the prototype workflow
4. Answer Kit's questions about interactions
5. Get a shareable Vercel URL in minutes!

## Module Structure

```
design-ops/
├── agents/
│   ├── design-ops-orchestrator.yaml    # Sage - Primary guide
│   ├── prototype-builder.yaml          # Kit - Prototype specialist
│   └── design-system-architect.yaml    # Atlas - Design system expert
├── workflows/
│   ├── prototype/                      # Figma → prototype → deploy
│   ├── sync-to-figma/                  # Code → Figma updates
│   ├── design-system-create/           # Extract design tokens
│   ├── design-system-maintain/         # Drift detection
│   └── component-sync/                 # Component synchronization
├── tasks/
├── templates/
│   └── figma-context/                  # .figma-context/ structure
├── data/
├── _module-installer/
│   └── installer.js                    # Custom installation logic
├── module.yaml                         # Installer configuration
└── README.md                           # This file
```

## Configuration

After installation, configuration is stored in `.bmad/design-ops/config.yaml`:

```yaml
prototype_output_path: ~/prototypes    # Where prototype projects are created
module_version: 2.0.0
```

## How It Works

### Design Context Persistence

When you create a prototype, the module stores Figma design information in a `.figma-context/` folder within your prototype project:

```
my-prototype/
├── .figma-context/
│   ├── manifest.json           # Index of frames, sync times
│   └── frames/
│       └── 242-5808.json       # Full design context per frame
├── src/                        # Generated prototype code
└── package.json
```

This enables:
- **Iterative tweaks** — Reference original node IDs for modifications
- **Multi-frame support** — Work on multiple frames from the same Figma file
- **Session persistence** — Return tomorrow and pick up where you left off
- **Bidirectional sync** — Diff against original to push changes back to Figma

## Examples

### Example 1: Create a Prototype

```
User: I want to prototype this dashboard design
      https://figma.com/design/abc123/Dashboard?node-id=242-5808

Kit:  Let me analyze your design...

      I found these interactive elements:
      - 3 navigation items
      - 2 buttons
      - 1 dropdown menu
      - 1 data table

      Let's define what happens when someone clicks each one.
      Starting with the navigation...

      When someone clicks "Settings", should it:
      1. Go to a new page?
      2. Open a slide-out panel?
      3. Show a modal?

User: New page

Kit:  Great! [continues through all interactions...]

      Ready to build! Deploying to Vercel...

      ✅ Your prototype is live!
      https://dashboard-prototype-abc123.vercel.app
```

### Example 2: Extract Design System

```
User: I want to create a design system from our main Figma file

Atlas: I'll audit your Figma file for design patterns...

       **Colors Found:**
       - Primary: #3B82F6 (used 47 times)
       - Secondary: #10B981 (used 23 times)
       - ⚠️ Inconsistency: #3B83F6 found 3 times (likely typo)

       **Typography:**
       - Headings: Inter Bold, 24/32/48px
       - Body: Inter Regular, 14/16px

       Should I consolidate the color inconsistencies and generate tokens?
```

## Development Status

- [x] Module structure created
- [x] Agents defined (Sage, Kit, Atlas)
- [x] Workflow plans documented
- [x] Installer configured
- [x] **Prototype workflow implemented** (v2.0 - Data-Driven Atomic Construction)
- [ ] Other workflows implemented
- [ ] Tasks implemented
- [ ] Full testing complete

**Current Phase:** Prototype workflow production-ready, other workflows in progress

### Implementation Roadmap

1. **Phase 1 (MVP):** `prototype` workflow + supporting tasks ✅ **COMPLETE**
2. **Phase 2:** `sync-to-figma` workflow
3. **Phase 3:** Design system workflows + `component-sync`

### v2.0 Prototype Methodology

The prototype workflow uses **Data-Driven Atomic Construction**:

1. **Never estimate** - Every value comes directly from Figma data
2. **Assets first** - Download ALL icons and images before writing code
3. **Tokens before components** - Extract design tokens upfront
4. **Bottom-up building** - Build atoms → molecules → organisms → page
5. **Verify incrementally** - Verify each component before composing
6. **Traceability** - Every value has a Figma node source
7. **Ask about interactions** - NEVER assume behaviors; always interview the user

## Requirements

- BMAD Method version 6.0.0 or higher
- Claude Code with MCP support
- Figma account with MCP authentication
- figma-svc Figma plugin (for bidirectional sync)

## Author

Created by Tyler on 2025-12-14

---

## Module Details

| Property | Value |
|----------|-------|
| **Module Code** | `design-ops` |
| **Category** | Design Tools / Operations |
| **Type** | Complex Module (parent with sub-modules) |
| **Version** | 2.0.0 |

**Last Updated:** 2025-12-14
