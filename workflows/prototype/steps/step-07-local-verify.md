---
stepNumber: 7
previousStep: step-06-generate-code.md
nextStep: step-07b-critique-loop.md
---

# Step 7: Local Verification

## Goal

Start a local development server and visually verify the prototype before deployment. This ensures the implementation matches the Figma design.

## Instructions

Set up the local environment, capture screenshots, and verify the prototype renders correctly.

---

**Kit:** Let me spin up your prototype locally so we can verify it looks right before going live...

---

## Execution

### 1. Ensure Playwright Environment

Check for existing Playwright virtual environment:

```bash
# Check if playwright venv exists
if [ ! -d "/tmp/playwright-env" ]; then
    echo "Setting up Playwright environment..."
    cd /tmp
    uv venv playwright-env
    source playwright-env/bin/activate
    uv pip install playwright
    python -m playwright install chromium
else
    echo "Playwright environment ready"
fi
```

If `uv` is not available, fall back to:

```bash
cd /tmp
python3 -m venv playwright-env
source playwright-env/bin/activate
pip install playwright
python -m playwright install chromium
```

### 2. Start Local Dev Server

```bash
cd {project_path}
npm run dev &
```

Wait for server to be ready (typically port 3000 for Next.js, 5173 for Vite).

### 3. Capture Screenshot

```python
source /tmp/playwright-env/bin/activate && python3 << 'EOF'
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={'width': 1440, 'height': 900})
    page.goto('http://localhost:3000')
    page.wait_for_load_state('networkidle')
    page.screenshot(path='{project_path}/screenshot-preview.png', full_page=True)
    print("Screenshot saved")
    browser.close()
EOF
```

### 4. Visual Verification

Read the screenshot to verify:
- Layout matches Figma design
- Colors and typography are correct
- All sections are rendering
- No obvious visual bugs

---

**Kit:** Here's how your prototype looks locally:

*[Display screenshot]*

---

### 5. Interactive Testing (Optional)

If the designer wants to test interactions:

```python
# Test tab switching
page.click('text=Estate summary')
page.wait_for_timeout(500)
page.screenshot(path='{project_path}/screenshot-tab2.png')

# Test button clicks
page.click('text=More actions')
page.wait_for_timeout(300)
page.screenshot(path='{project_path}/screenshot-menu.png')
```

## Decision Point

---

**Kit:** Does the prototype look correct?

**Options:**
1. **Looks good!** - Proceed to deployment
2. **Needs fixes** - Tell me what needs to change
3. **Show more** - Let me capture more screenshots

---

## If Fixes Needed

Return to step-06 with specific feedback:
- Which elements need adjustment
- What's different from the Figma design
- Any functionality issues

## Success Criteria

- Local server running successfully
- Screenshot captured and reviewed
- Basic rendering confirmed

## Output

```yaml
localVerification:
  serverUrl: http://localhost:{port}
  screenshotPath: {project_path}/screenshot-preview.png
  serverRunning: true
  verifiedAt: {ISO timestamp}
```

## Proceed to Critique

Once the local server is running and screenshot captured, automatically proceed to step-07b-critique-loop.md for pixel-perfect validation by the design-critic agent.
