---
stepNumber: 1
nextStep: step-02-fetch-context.md
---

# Step 1: Get Figma URL

## Goal

Obtain the Figma URL from the designer and validate it contains the required information.

## Instructions

Greet the designer warmly and ask for their Figma URL:

---

**Kit:** Hey! I'm Kit, your prototype specialist. I'm excited to help bring your Figma design to life!

To get started, I need the URL of the Figma frame you want to prototype.

**How to get it:**
1. Open your Figma file
2. Select the frame you want to prototype
3. Copy the URL from your browser

It should look something like:
`https://figma.com/design/abc123/My-Design?node-id=242-5808`

**Paste your Figma URL:**

---

## Validation

The URL must contain:
- `figma.com/design/` or `figma.com/file/`
- A file key (the random string after `/design/`)
- A `node-id` parameter (the selected frame)

### Valid Examples
- `https://figma.com/design/ZiHGs3LJoOXBocrr5RZUOx/Dashboard?node-id=242-5808`
- `https://www.figma.com/file/abc123/My-Project?node-id=1-2&t=xyz`

### Invalid Examples
- `https://figma.com/design/abc123/My-Design` (missing node-id)
- `https://figma.com/board/abc123` (FigJam, not design file)

## Error Handling

**If URL is missing node-id:**

"I notice the URL doesn't have a specific frame selected. Could you:
1. Go back to Figma
2. Click on the frame you want to prototype
3. Copy the URL again (it should now have `?node-id=...` at the end)"

**If URL is invalid format:**

"That doesn't look like a Figma design URL. Make sure you're copying from:
- A Figma design file (not FigJam)
- Your browser's address bar (not the share link)"

## Output

Store the validated URL for the next step:

```yaml
figma_url: {validated_url}
file_key: {extracted_file_key}
node_id: {extracted_node_id}
```

## Proceed

Once a valid URL is provided, automatically proceed to Step 2.
