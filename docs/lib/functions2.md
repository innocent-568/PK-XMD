## lib/functions2.js

Adds enhancements over `functions.js` and includes:
- `empiretourl(path)` → Promise<object>
- `getBuffer(url, options)` → Promise<Buffer|null>
- `getGroupAdmins(participants)` → string[]
- `getRandom(ext)` → string
- `h2k(num)` → string
- `isUrl(text)` → RegExpMatchArray|null
- `Json(value)` → string
- `runtime(seconds)` → string (compact)
- `sleep(ms)` → Promise<void>
- `fetchJson(url, options)` → Promise<any|null>
- `saveConfig(key, value)` → void

Example:
```js
const { empiretourl, saveConfig } = require('../lib/functions2');
await saveConfig('BOT_NAME', 'PK-XMD');
const res = await empiretourl('/path/to/file.jpg');
```
