---
stepNumber: 8
previousStep: step-07b-critique-loop.md
nextStep: null
---

# Step 8: Deploy

## Goal

Deploy the generated prototype to Vercel and provide a shareable URL.

## Instructions

Execute the deployment and celebrate success!

---

**Kit:** 🚀 Deploying to Vercel...

---

## Execution

### 1. Check Vercel CLI

```bash
vercel --version
```

If not installed:

---

**Kit:** Oops! Vercel CLI isn't installed. No worries, you have two options:

**Option 1:** Install it now
```bash
npm i -g vercel
vercel login
```
Then I'll deploy automatically.

**Option 2:** Deploy manually later
```bash
cd {project_path}
npm install
npx vercel
```

Your prototype is ready at `{project_path}` - you can deploy whenever!

---

### 2. Initialize Git

If not already initialized:

```bash
cd {project_path}
git init
git add .
git commit -m "Initial prototype from Figma

🎨 Generated with Design Ops
Source: {figma_url}
Frame: {frame_name}"
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Deploy

```bash
vercel --yes --prod
```

Capture the deployment URL from output.

### 5. Update Manifest

Update `.figma-context/manifest.json`:

```json
{
  "deployment": {
    "url": "{deployment_url}",
    "platform": "vercel",
    "deployedAt": "{ISO timestamp}"
  }
}
```

## Success

---

**Kit:** 🎉 **Your prototype is LIVE!**

**URL:** {deployment_url}

Share this link with anyone - they can view and interact with your prototype right in their browser!

---

### What's Next

**Kit:** Here are some things you can do now:

**Share it:**
- Send the URL to stakeholders for feedback
- Test on mobile devices
- Share with your team

**Iterate on it:**
- Run the prototype workflow again to add more frames
- Make changes to the code directly
- Sync changes back to Figma with `/bmad:design-ops:workflows:sync-to-figma`

**Collaborate:**
- The code is in a Git repo at `{project_path}`
- Others can clone it and make changes
- Push to GitHub for team collaboration

---

## Summary

---

**Kit:** **Prototype Complete! 🎨→💻→🔍→🌐**

**What we built:**
- Analyzed your Figma design
- Defined {interaction_count} interactions
- Generated {component_count} components
- **Pixel verified** by design-critic ({critique_iterations} review cycles, {pass_rate}% fidelity)
- Deployed to production

**Your prototype:**
- **Live URL:** {deployment_url}
- **Local path:** {project_path}
- **Design cache:** `{project_path}/.figma-context/`
- **Critique report:** `{project_path}/.figma-context/critique-report.yaml`

**Source Figma:** {figma_url}

It was great working with you! If you need to prototype another frame or sync changes back to Figma, just let me know.

🛠️ Kit, signing off!

---

## Output

```yaml
deployment:
  url: {deployment_url}
  platform: vercel
  deployedAt: {ISO timestamp}

workflow_complete: true

summary:
  figmaUrl: {figma_url}
  frameName: {frame_name}
  projectPath: {project_path}
  interactions: {count}
  components: {count}
  deploymentUrl: {deployment_url}

  critique:
    iterations: {critique_iterations}
    finalPassRate: "{pass_rate}%"
    issuesFixed: {issues_fixed}
    exceptionsApproved: {exceptions_approved}
```

## Workflow Complete

The prototype workflow is now complete. Designer has:
- A live, shareable prototype URL
- A **pixel-verified** local codebase they can modify
- Cached Figma context for future sync
- Git repo for collaboration
- Critique report documenting fidelity verification
