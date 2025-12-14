# Design Ops Development Roadmap

## Phase 1: MVP (Prototype Workflow)

### Tasks (Build First)

- [ ] Implement `figma-context-fetch` task
  - Wraps Figma MCP's `get_design_context`
  - Stores result to `.figma-context/frames/{nodeId}.json`
  - Updates `.figma-context/manifest.json`
  - Location: `tasks/figma-context-fetch.md`
  - Priority: **Critical** (all workflows depend on this)

- [ ] Implement `vercel-deploy` task
  - Initializes Git repo if needed
  - Runs `vercel deploy`
  - Returns deployment URL
  - Location: `tasks/vercel-deploy.md`
  - Priority: **High**

### Workflows

- [ ] Implement `prototype` workflow
  - Use: `/bmad:bmb:workflows:create-workflow`
  - Input: `workflows/prototype/README.md`
  - Steps:
    1. Get Figma URL from user
    2. Run figma-context-fetch task
    3. Analyze frame, identify interactive elements
    4. Guide interaction definition (conversational)
    5. Ask framework/styling preferences
    6. Generate prototype code
    7. Run vercel-deploy task
    8. Return shareable URL
  - Priority: **Critical** (core value proposition)

### Integration

- [ ] Test Figma MCP integration
  - Verify `mcp__figma__get_design_context` works
  - Test with real Figma URLs

- [ ] Test figma-svc-bridge integration
  - Verify plugin connection
  - Test basic modifications

- [ ] Update agent menus
  - Remove placeholder routes
  - Point to implemented workflows

## Phase 2: Bidirectional Sync

### Tasks

- [ ] Implement `diff-figma-code` task
  - Compare `.figma-context/` against current code
  - Identify color/text/layout changes
  - Generate change summary
  - Location: `tasks/diff-figma-code.md`
  - Priority: **Medium**

### Workflows

- [ ] Implement `sync-to-figma` workflow
  - Use: `/bmad:bmb:workflows:create-workflow`
  - Input: `workflows/sync-to-figma/README.md`
  - Steps:
    1. Read `.figma-context/` from prototype
    2. Run diff-figma-code task
    3. Present changes for approval
    4. Execute via figma-svc-bridge MCP
    5. Update sync timestamps
  - Priority: **Medium**

## Phase 3: Design System Platform

### Tasks

- [ ] Implement `design-token-extract` task
  - Parse Figma styles into tokens
  - Support JSON and CSS output formats
  - Location: `tasks/design-token-extract.md`
  - Priority: **Low**

### Workflows

- [ ] Implement `design-system-create` workflow
  - Use: `/bmad:bmb:workflows:create-workflow`
  - Input: `workflows/design-system-create/README.md`
  - Priority: **Low**

- [ ] Implement `design-system-maintain` workflow
  - Use: `/bmad:bmb:workflows:create-workflow`
  - Input: `workflows/design-system-maintain/README.md`
  - Priority: **Low**

- [ ] Implement `component-sync` workflow
  - Use: `/bmad:bmb:workflows:create-workflow`
  - Input: `workflows/component-sync/README.md`
  - Priority: **Low**

## Phase 4: Polish and Launch

### Testing

- [ ] Test installer in clean project
- [ ] Test prototype workflow end-to-end
- [ ] Test with various Figma designs (simple, complex, multi-frame)
- [ ] Test error handling (missing MCP, plugin disconnected)

### Documentation

- [ ] Add troubleshooting section to README
- [ ] Create video walkthrough
- [ ] Document common issues and solutions

### Release

- [ ] Version bump to 1.0.0
- [ ] Create release notes
- [ ] Tag release in Git

---

## Quick Commands

### Create New Workflow
```bash
/bmad:bmb:workflows:create-workflow
```

### Test Module Installation
```bash
bmad install design-ops
```

### Start Primary Agent
```bash
/bmad:design-ops:agents:design-ops-orchestrator
```

### Check Figma MCP Status
```bash
# In Claude Code, test the Figma MCP
mcp__figma__whoami
```

### Check figma-svc-bridge Status
```bash
# In Claude Code, test the bridge
mcp__figma-svc-bridge__figma_bridge_status
```

---

## Development Notes

### Important Considerations

1. **MCP Dependencies** — Both Figma MCP and figma-svc-bridge must be configured and working before testing workflows

2. **Figma Plugin** — The figma-svc plugin must be running in Figma for any write operations (sync-to-figma, component-sync)

3. **Vercel Authentication** — User must be logged into Vercel CLI for prototype deployment

4. **Design Context Format** — The `.figma-context/` structure is critical for multi-frame support and bidirectional sync. Don't change the schema without updating all dependent workflows.

### Testing Strategy

1. Start with `figma-context-fetch` task — it's the foundation
2. Test with a simple Figma frame (few elements)
3. Progress to complex frames (many interactive elements)
4. Test multi-frame scenarios last

### Module Structure Reference

```
design-ops/
├── agents/                    ✅ Complete (YAML definitions)
├── workflows/                 ✅ Structure + plans, needs implementation
│   ├── prototype/             ⏳ Ready for create-workflow
│   ├── sync-to-figma/         ⏳ Ready for create-workflow
│   ├── design-system-create/  ⏳ Ready for create-workflow
│   ├── design-system-maintain/⏳ Ready for create-workflow
│   └── component-sync/        ⏳ Ready for create-workflow
├── tasks/                     ⏳ Needs implementation
├── templates/                 ✅ Created
├── data/                      ✅ Created
├── _module-installer/         ✅ Complete (installer.js)
├── module.yaml                ✅ Complete
├── README.md                  ✅ Complete
└── TODO.md                    ✅ This file
```

---

## Completion Criteria

The module is complete when:

- [ ] Phase 1 complete (prototype workflow working end-to-end)
- [ ] Installation works smoothly with dependency checks
- [ ] A designer can go from Figma URL to deployed prototype
- [ ] Documentation covers all implemented features

**MVP Definition:** A designer can paste a Figma URL and get a working, deployed prototype with defined interactions.

---

Created: 2025-12-14
Last Updated: 2025-12-14
