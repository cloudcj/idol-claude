# MCP Servers

This project uses three MCP servers for Claude Code.

| MCP | Purpose | Scope |
|-----|---------|-------|
| [lean-ctx](mcp/lean-ctx.md) | Token compression for file reads, shell output, searches | Project |
| [playwright](mcp/playwright.md) | Browser automation — navigate, screenshot, interact | Project |
| [context7](mcp/context7.md) | Real-time library documentation fetching | Project |

## Quick Setup on New Device

1. Install Node.js + npm
2. Install lean-ctx: `npm install -g lean-ctx-bin`
3. Clone this project (`.mcp.json` is already committed)
4. Open in Claude Code — it will auto-connect all three MCPs
5. Restart Claude Code if MCPs don't appear

See each MCP's file in the `mcp/` folder for full details.
