## lib/sticker-utils.js

- `fetchImage(url)` → Promise<Buffer>
- `fetchGif(url)` → Promise<Buffer>
- `gifToSticker(gifBuffer)` → Promise<Buffer> (WebP)

Example:
```js
const { fetchGif, gifToSticker } = require('../lib/sticker-utils');
const gif = await fetchGif('https://api.example.com/random.gif');
const webp = await gifToSticker(gif);
await conn.sendMessage(m.chat, { sticker: webp });
```
