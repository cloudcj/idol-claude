# context7 MCP

## What It Does
Fetches real-time, up-to-date library documentation. Instead of Claude relying on stale training data, it pulls current docs from React, Django, Mantine, Next.js, etc. — improving accuracy of generated code.

---

## Prerequisites
- Node.js + npm installed
- Context7 API key (see below)

---

## Installation
No installation needed — runs via `npx` automatically.

**Verify:**
```bash
npx @upstash/context7-mcp --version
```

---

## API Key
The API key is stored in `.mcp.json`:
```
ctx7sk-1aa3d882-a6d8-4442-ad20-9da2d4b221c9
```

If the key expires or gets compromised:
1. Go to https://context7.com/dashboard
2. Generate a new API key
3. Update the `--api-key` value in `.mcp.json`
4. Restart Claude Code

---

## Add to Claude Code

### Project-scoped (this project only)
Run from inside your project directory. Saves to `.mcp.json`.
```bash
claude mcp add --scope project context7 -- npx -y @upstash/context7-mcp --api-key YOUR_API_KEY
```

### Global (all projects)
Saves to `C:\Users\<you>\.claude.json`.
```bash
claude mcp add --scope user context7 -- npx -y @upstash/context7-mcp --api-key YOUR_API_KEY
```

Replace `YOUR_API_KEY` with the actual key above.

---

## Remove from Claude Code

### Project-scoped
```bash
claude mcp remove context7
```

### Global
```bash
claude mcp remove --scope user context7
```

---

## Usage
Mention libraries in your prompts and context7 automatically fetches the latest docs:
- "Create a Mantine form component"
- "Build a Django REST API endpoint"
- "Setup React Router v6 navigation"
- "Configure Vite for production build"
