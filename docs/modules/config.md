## Configuration

Configuration is sourced from `config.env` via `config.js` and exposed as module exports.

Common keys:
- `SESSION_ID`: WhatsApp session token
- `PREFIX`: Command prefix (default: ".")
- `BOT_NAME`, `OWNER_NUMBER`, `OWNER_NAME`
- Feature toggles: `ADMIN_EVENTS`, `WELCOME`, `ANTI_LINK`, `AUTO_TYPING`, `AUTO_STICKER`, `AUTO_REPLY`, `ALWAYS_ONLINE`, `READ_MESSAGE`, `AUTO_REACT`, `ANTI_BAD`, `ANTI_VV`, `AUTO_RECORDING`, `ANTICALL`, etc.

Usage:
```js
const config = require('../config');
if (config.ADMIN_EVENTS === 'true') {
  // enable admin events announcements
}
```
