# MCP Servers Setup Guide

This project uses three MCP (Model Context Protocol) servers for Claude Code. This guide explains how to set them up on a new device.

## Overview

| MCP | Purpose | Type | Status |
|-----|---------|------|--------|
| **lean-ctx** | Compresses file reads, shell output, searches to save tokens | Local binary | Project-scoped |
| **playwright** | Browser automation (navigate, screenshot, interact with web) | Node.js package | Project-scoped |
| **context7** | Fetches real-time library documentation for accurate code generation | Node.js package | Project-scoped |

---

## Prerequisites

- **Node.js + npm** (for Playwright and Context7)
- **Windows** (this project is Windows-based)
- **Claude Code** VSCode extension installed

---

## Setup on New Device

### 1. Clone the Project

```bash
git clone <your-repo-url>
cd idol-claude
```

The `.mcp.json` file is already committed, so all MCP configurations will be present.

### 2. Install Dependencies

```bash
npm install
```

This installs the base project dependencies.

---

## MCP Setup Instructions

### **lean-ctx**

**What it does:** Compresses everything between Claude and the LLM to save tokens. File reads get AST-aware compression, shell output gets pattern-matched and stripped.

**Installation:**

**Option A — npm (Windows recommended):**
```bash
npm install -g lean-ctx-bin
```

**Option B — Download binary:**
1. Go to https://github.com/yvgude/lean-ctx/releases
2. Download `lean-ctx-x86_64-pc-windows-msvc.zip`
3. Extract and add folder to your PATH

**Option C — cargo (if Rust installed):**
```bash
cargo install lean-ctx
```

**Verify:**
```bash
lean-ctx --version
```
Should show `2.15.0` or newer.

**Check system:**
```bash
lean-ctx doctor
```

**How it works in this project:**
- Configured in `.mcp.json` to run as `lean-ctx` command
- Automatically compresses file reads when you use Claude
- Run `lean-ctx gain` to see token savings

---

### **Playwright**

**What it does:** Automate browser interactions. Navigate websites, take screenshots, click elements, fill forms, extract page content.

**Installation:**

Runs via `npx`, so just need Node.js (already installed for the project).

**Verify:**
```bash
npx @playwright/mcp@latest --version
```

**How it works in this project:**
- Configured in `.mcp.json` to run `npx @playwright/mcp@latest`
- Claude Code will automatically use browser tools when you ask
- Example: "Navigate to google.com and take a screenshot"

---

### **Context7**

**What it does:** Fetches real-time, up-to-date library documentation. Instead of Claude relying on stale training data, it pulls current docs from React, Django, Next.js, etc.

**Installation:**

Runs via `npx`, so just need Node.js (already installed for the project).

**Verify:**
```bash
npx @upstash/context7-mcp --version
```

**API Key:**
The API key is already in `.mcp.json`:
```
ctx7sk-1aa3d882-a6d8-4442-ad20-9da2d4b221c9
```

If this key gets compromised or expires, regenerate it:
1. Go to https://context7.com/dashboard
2. Create a new API key
3. Update `.mcp.json` with the new key (replace the `--api-key` value)

**How it works in this project:**
- Configured in `.mcp.json` to run `npx @upstash/context7-mcp --api-key ...`
- Automatically fetches docs when you mention libraries (React, Django, Mantine, etc.)
- Example: "Create a Mantine form component"

---

## Setup Check

After installation, restart Claude Code and run:

```bash
lean-ctx doctor
```

Check that all three MCP servers appear in Claude Code's MCP list (use `/mcp` command).

---

## Using MCP Servers

### lean-ctx
```bash
# See token savings after work
lean-ctx gain

# Get token metrics
lean-ctx metrics

# Update to latest version
lean-ctx update
```

### Playwright
Just mention browser tasks in your prompts:
- "Navigate to localhost:3000 and take a screenshot"
- "Click the login button"
- "Fill the form with test data"

### Context7
Mention libraries in your prompts:
- "Create a React component using Context7"
- "Build Django REST API endpoint"
- "Setup Mantine theme configuration"

---

## Troubleshooting

### lean-ctx not found
```bash
# Check if installed
lean-ctx --version

# If not, reinstall
npm install -g lean-ctx-bin
```

### Playwright not connecting
```bash
# Verify npx works
npx @playwright/mcp@latest --help

# Restart Claude Code
```

### Context7 API key invalid
1. Check `.mcp.json` for the correct API key
2. Regenerate key at https://context7.com/dashboard
3. Update `.mcp.json`
4. Restart Claude Code

### All MCP servers not showing
```bash
# Restart Claude Code (Ctrl+Shift+P > "Reload Window")
# Or restart VSCode entirely
```

---

## Files Reference

- `.mcp.json` — MCP server configurations (committed to repo)
- `CLAUDE.md` — Claude Code instructions and lean-ctx setup
- `AGENTS.md` — AI agent rules

---

## Notes

- All MCP servers are **project-scoped** (only work in this project)
- `.mcp.json` is committed to git — new team members get the same setup automatically
- No manual setup needed per MCP — the config in `.mcp.json` handles everything
- Just install the binaries/tools and restart Claude Code

---

## Adding MCP Servers: Project vs Global

Understanding where an MCP server is registered determines which projects it affects.

### Scopes Explained

| Scope | Flag | Where It Saves | Affects |
|-------|------|----------------|---------|
| **Project** | `--scope project` | `.mcp.json` in project root | This project only |
| **User (Global)** | `--scope user` | `~/.claude.json` (global) | All your projects |

---

### Adding Project-Scoped MCP (this project only)

Run from **inside your project directory**. Config saves to `.mcp.json`.

**lean-ctx:**
```bash
claude mcp add --scope project lean-ctx lean-ctx
```

**Playwright:**
```bash
claude mcp add --scope project playwright npx @playwright/mcp@latest
```

**Context7:**
```bash
claude mcp add --scope project context7 -- npx -y @upstash/context7-mcp --api-key YOUR_API_KEY
```

---

### Adding Global MCP (all projects)

Run from **anywhere**. Config saves to `~/.claude.json`.

**lean-ctx:**
```bash
claude mcp add --scope user lean-ctx lean-ctx
```

**Playwright:**
```bash
claude mcp add --scope user playwright npx @playwright/mcp@latest
```

**Context7:**
```bash
claude mcp add --scope user context7 -- npx -y @upstash/context7-mcp --api-key YOUR_API_KEY
```

---

### Removing an MCP

**Project-scoped** (run from inside your project directory):
```bash
claude mcp remove playwright
claude mcp remove lean-ctx
claude mcp remove context7
```
This removes the entry from `.mcp.json` in your project.

**Global (user-scoped)**:
```bash
claude mcp remove --scope user playwright
claude mcp remove --scope user lean-ctx
claude mcp remove --scope user context7
```
This removes the entry from `C:\Users\<you>\.claude.json`.

**Full uninstall of lean-ctx** (removes binary + all configs):
```bash
lean-ctx uninstall
```

---

### Listing Active MCP Servers

```bash
claude mcp list
```

Or inside Claude Code, type `/mcp` to see connected servers.

---

### Which Scope Should I Use?

- **lean-ctx** → Project-scoped (compression settings may differ per project)
- **playwright** → Project-scoped (browser automation is project-specific)
- **context7** → Either works. Use project-scoped to keep it isolated, or global if you want docs across all projects.

---

Last updated: 2026-04-03
