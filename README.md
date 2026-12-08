# Herald MCP

**Herald** is the Quack / Ugly Duckling Discord MCP for announcing pull requests.

It is a thin branded launcher over [`@pasympa/discord-mcp`](https://www.npmjs.com/package/@pasympa/discord-mcp) with a PR-friendly default tool surface: **discovery + messages + webhooks**.

![Herald icon](assets/herald-icon.jpg)

## Quick install (Cursor)

Add to `~/.cursor/mcp.json`:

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

Until the package is on npm, use GitHub instead:

```json
{
  "mcpServers": {
    "herald": {
      "command": "npx",
      "args": ["-y", "github:WhimsiCode/herald-mcp"],
      "env": {
        "DISCORD_TOKEN": "YOUR_BOT_TOKEN"
      }
    }
  }
}
```

Restart Cursor after saving.

## Bot setup

1. Create an application in the [Discord Developer Portal](https://discord.com/developers/applications).
2. Open **Bot** → reset/copy the token → enable **Message Content Intent** and **Server Members Intent**.
3. Set the bot avatar to [`assets/herald-icon.jpg`](assets/herald-icon.jpg).
4. Invite the bot (replace `YOUR_CLIENT_ID`):

```text
https://discord.com/oauth2/authorize?client_id=YOUR_CLIENT_ID&scope=bot&permissions=2147608640
```

That permission set covers view/send/embed/attach/read history/manage webhooks — enough for PR announces.

## Defaults

| Variable | Herald default | Notes |
| --- | --- | --- |
| `DISCORD_TOKEN` | required | Your bot token |
| `DISCORD_MCP_TOOLSETS` | `discovery,messages,webhooks` | Override with `all` or any upstream toolset list |
| `DISCORD_ALLOWED_GUILDS` | unset | Recommended: lock to your Quack/ops server |
| `HERALD_DISPLAY_NAME` | `Herald` | Docs / recipe label |

## Announce a PR

Ask the assistant:

> Find the `#prs` channel, then post a Herald embed for this PR: \<url\>. Title, author, branch, one-line summary.

Or call `discord_send_embed` with the shape in [`examples/pr-announce-embed.json`](examples/pr-announce-embed.json).

For webhook-as-Herald (custom username/avatar per message), use `discord_send_webhook_message` with:

- `username`: `Herald`
- `avatar_url`: `https://raw.githubusercontent.com/WhimsiCode/herald-mcp/main/assets/herald-icon.jpg`

## Share with people

See [`SHARE.md`](SHARE.md) for a ready-to-paste invite blurb.  
Example Cursor config: [`examples/cursor-mcp.json`](examples/cursor-mcp.json).

## Local run

```bash
npm install
set DISCORD_TOKEN=your_token
npm start
```

## Credits

Discord engine by [PaSympa/discord-mcp](https://github.com/PaSympa/discord-mcp) (MIT).  
Herald branding & PR-announce packaging by WhimsiCode / Quack.
