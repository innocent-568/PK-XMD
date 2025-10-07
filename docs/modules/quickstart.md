## Quickstart

- Install dependencies and configure environment variables in `config.env`.
- Start the bot per README instructions.
- Explore the commands with `.menu` or `.listmenu`.
- Build your own command by creating a file in `plugins/` and registering via `cmd({ pattern: "yourcmd", desc: "...", category: "..." }, async (conn, mek, ctx) => { /* ... */ }))`.
