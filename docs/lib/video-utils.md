## lib/video-utils.js

- `videoToWebp(videoBuffer)` → Promise<Buffer>

Example:
```js
const { videoToWebp } = require('../lib/video-utils');
const webpSticker = await videoToWebp(videoBuf);
```
