# lean-ctx MCP

## What It Does
Compresses everything between Claude and the LLM to save tokens. File reads get AST-aware compression, shell output gets pattern-matched and stripped. Reduces token usage by 60–99% per file read.

---

## Prerequisites
- Windows device
- One of: npm, cargo (Rust), or manual binary download

---

## Installation (Binary)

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

---

## Add to Claude Code

### Project-scoped (this project only)
Run from inside your project directory. Saves to `.mcp.json`.
```bash
claude mcp add --scope project lean-ctx lean-ctx
```

### Global (all projects)
Saves to `C:\Users\<you>\.claude.json`.
```bash
claude mcp add --scope user lean-ctx lean-ctx
```

---

## Remove from Claude Code

### Project-scoped
```bash
claude mcp remove lean-ctx
```

### Global
```bash
claude mcp remove --scope user lean-ctx
```

### Full uninstall (binary + all configs)
```bash
lean-ctx uninstall
```

---

## Usage
```bash
# Check token savings
lean-ctx gain

# Check system health
lean-ctx doctor

# Update to latest version
lean-ctx update
```

Claude automatically uses lean-ctx tools (`ctx_read`, `ctx_search`, `ctx_shell`, `ctx_tree`) instead of default file reading tools once connected.
