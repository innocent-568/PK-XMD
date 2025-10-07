## lib/index.js

Re-exports frequently used utilities:
- AntiDelete helpers from `./antidel`
- `getBuffer`, `getGroupAdmins`, `getRandom`, `h2k`, `isUrl`, `Json`, `runtime`, `sleep`, `fetchJson`
- `DATABASE`
- `sms`, `downloadMediaMessage`

Usage:
```js
const { getBuffer, sms, DATABASE } = require('../lib');
```
