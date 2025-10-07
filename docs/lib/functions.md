## lib/functions.js

Exports:
- `getBuffer(url, options)` → Promise<Buffer>
- `getGroupAdmins(participants)` → string[]
- `getRandom(ext)` → string
- `h2k(num)` → string
- `isUrl(text)` → RegExpMatchArray|null
- `Json(value)` → string
- `runtime(seconds)` → string
- `sleep(ms)` → Promise<void>
- `fetchJson(url, options)` → Promise<any>

Example:
```js
const { getBuffer, runtime } = require('../lib/functions');
const buf = await getBuffer('https://example.com/image.jpg');
console.log('Uptime:', runtime(process.uptime()));
```
