# Share Herald with your team

Copy/paste this:

---

**Herald** — Discord MCP for PR announcements (Cursor / Claude / VS Code)

1. Create a Discord bot → enable **Message Content** + **Server Members** intents  
2. Invite it to your server  
3. Add to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "herald": {
      "command": "npx",
      "args": ["-y", "@whimsicode/herald-mcp"],
      "env": {
        "DISCORD_TOKEN": "YOUR_BOT_TOKEN"
      }
    }
  }
}
```

4. Restart Cursor. Ask: *“List my Discord guilds”* then *“Announce this PR in #prs”*.

Repo: https://github.com/WhimsiCode/herald-mcp  
Icon: use `assets/herald-icon.jpg` as the bot avatar in the Discord Developer Portal.

**Each person uses their own bot token — never share tokens.**

---
