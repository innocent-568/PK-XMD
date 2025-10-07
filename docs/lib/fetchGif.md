## lib/fetchGif.js

- `fetchGif(url)` → Promise<Buffer>
- `gifToVideo(gifBuffer)` → Promise<Buffer> (MP4)

Example:
```js
const { fetchGif, gifToVideo } = require('../lib/fetchGif');
const gif = await fetchGif('https://.../file.gif');
const mp4 = await gifToVideo(gif);
```
