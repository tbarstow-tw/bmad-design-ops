# Task: vercel-deploy

Deploy a prototype project to Vercel and return a shareable URL.

## Purpose

This task handles the deployment step of the prototype workflow:
1. Initializes a Git repo if needed
2. Installs dependencies
3. Deploys to Vercel
4. Returns a shareable production URL

## Input

- `project_path` (required): Path to the prototype project
- `project_name` (optional): Name for the Vercel project (defaults to directory name)

## Output

- Git repository initialized (if not already)
- Project deployed to Vercel
- Returns deployment URL

## Execution

```xml
<task>
  <name>vercel-deploy</name>

  <instructions>
    You are executing the vercel-deploy task. Follow these steps exactly:

    ## Step 1: Verify Prerequisites

    Check that Vercel CLI is available:

    ```bash
    vercel --version
    ```

    If not installed, inform user:
    "Vercel CLI not found. Install with: npm i -g vercel"

    ## Step 2: Navigate to Project

    ```bash
    cd {project_path}
    ```

    Verify package.json exists. If not, this isn't a valid project.

    ## Step 3: Initialize Git (if needed)

    Check if .git exists:

    ```bash
    ls -la .git
    ```

    If not, initialize:

    ```bash
    git init
    git add .
    git commit -m "Initial prototype from Figma

    🎨 Generated with Design Ops module
    Source: {figma_url from manifest if available}"
    ```

    ## Step 4: Install Dependencies

    ```bash
    npm install
    ```

    Or if using other package managers, detect from lockfile:
    - yarn.lock → `yarn install`
    - pnpm-lock.yaml → `pnpm install`
    - bun.lockb → `bun install`

    ## Step 5: Deploy to Vercel

    Deploy with automatic configuration:

    ```bash
    vercel --yes --prod
    ```

    The `--yes` flag accepts default settings.
    The `--prod` flag deploys to production URL.

    If this is the first deployment, Vercel will:
    - Detect the framework (React, Next.js, Vite, etc.)
    - Configure build settings automatically
    - Create a new project

    ## Step 6: Capture Deployment URL

    The `vercel` command outputs the deployment URL.
    Capture it from the output - it will look like:
    - `https://{project-name}.vercel.app`
    - Or `https://{project-name}-{hash}.vercel.app`

    ## Step 7: Update Manifest (optional)

    If `.figma-context/manifest.json` exists, update it:

    ```json
    {
      "deployment": {
        "url": "{deployment_url}",
        "deployedAt": "{ISO timestamp}",
        "platform": "vercel"
      }
    }
    ```

    ## Step 8: Return Result

    Return a summary:

    ```json
    {
      "success": true,
      "url": "{deployment_url}",
      "projectName": "{project_name}",
      "deployedAt": "{ISO timestamp}",
      "gitInitialized": true/false,
      "platform": "vercel"
    }
    ```

    ## Error Handling

    - If Vercel CLI not installed: Return error with install instructions
    - If not logged in: Return error suggesting `vercel login`
    - If build fails: Return build error output for debugging
    - If deployment fails: Return Vercel error message

    ## Common Issues

    1. **Not logged in**: Run `vercel login` first
    2. **Build fails**: Check package.json scripts, ensure `build` script exists
    3. **Framework not detected**: May need vercel.json configuration
  </instructions>

  <example>
    Input:
      project_path: ./my-prototype
      project_name: dashboard-prototype

    Output:
      {
        "success": true,
        "url": "https://dashboard-prototype.vercel.app",
        "projectName": "dashboard-prototype",
        "deployedAt": "2025-12-14T15:30:00Z",
        "gitInitialized": true,
        "platform": "vercel"
      }
  </example>
</task>
```

## Dependencies

- Vercel CLI installed (`npm i -g vercel`)
- User authenticated (`vercel login`)
- Valid Node.js project with package.json

## Used By

- `prototype` workflow
