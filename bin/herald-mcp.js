#!/usr/bin/env node
"use strict";

/**
 * Herald — branded Discord MCP launcher for PR announcements.
 * Defaults to discovery + messages + webhooks; override with DISCORD_MCP_TOOLSETS.
 * Engine: @pasympa/discord-mcp (MIT).
 */

const DEFAULT_TOOLSETS = "discovery,messages,webhooks";

if (!process.env.DISCORD_MCP_TOOLSETS || process.env.DISCORD_MCP_TOOLSETS.trim() === "") {
  process.env.DISCORD_MCP_TOOLSETS = DEFAULT_TOOLSETS;
}

if (!process.env.HERALD_DISPLAY_NAME) {
  process.env.HERALD_DISPLAY_NAME = "Herald";
}

if (!process.env.DISCORD_TOKEN || process.env.DISCORD_TOKEN.trim() === "") {
  console.error(
    [
      "Herald MCP: DISCORD_TOKEN is required.",
      "Create a Discord bot, enable Message Content + Server Members intents,",
      "invite it to your server, then set DISCORD_TOKEN in your MCP config.",
      "See https://github.com/WhimsiCode/herald-mcp",
    ].join("\n"),
  );
  process.exit(1);
}

try {
  require("@pasympa/discord-mcp/dist/index.js");
} catch (err) {
  console.error("Herald MCP failed to start the Discord engine.");
  console.error(err && err.message ? err.message : err);
  process.exit(1);
}
