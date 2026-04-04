# Playwright MCP

## What It Does
Browser automation for Claude. Navigate websites, take screenshots, click elements, fill forms, and extract page content directly from prompts.

---

## Prerequisites
- Node.js + npm installed

---

## Installation
No installation needed — runs via `npx` automatically.

**Verify:**
```bash
npx @playwright/mcp@latest --help
```

---

## Add to Claude Code

### Project-scoped (this project only)
Run from inside your project directory. Saves to `.mcp.json`.
```bash
claude mcp add --scope project playwright npx @playwright/mcp@latest
```

### Global (all projects)
Saves to `C:\Users\<you>\.claude.json`.
```bash
claude mcp add --scope user playwright npx @playwright/mcp@latest
```

---

## Remove from Claude Code

### Project-scoped
```bash
claude mcp remove playwright
```

### Global
```bash
claude mcp remove --scope user playwright
```

---

## Usage
Just mention browser tasks in your prompts:
- "Navigate to localhost:3000 and take a screenshot"
- "Go to this URL and summarize what the page is about"
- "Click the login button"
- "Fill the form with test data"

### Notes
- `.playwright-mcp/` folder is auto-created to store browser snapshots — safe to delete anytime
- Add `.playwright-mcp/` to `.gitignore` to avoid committing snapshots
