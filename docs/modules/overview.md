## Overview

PK-XMD is a WhatsApp bot built on Baileys. The project exposes:

- Core utility functions via `lib/`
- Messaging helpers via `lib/msg.js`
- Media helpers via `lib/sticker-utils.js`, `lib/video-utils.js`, `lib/fetchGif.js`
- Database access via `lib/database.js`
- Anti-call handler via `lib/anticall.js`
- Group event handler via `lib/groupevents.js`
- Data persistence utilities via `data/`
- Plugin system via `command.js` + `plugins/`

Use the plugin system (`cmd({ ... }, handler)`) to register commands.
