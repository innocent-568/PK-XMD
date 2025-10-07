## data/converter.js

Audio conversion utility wrapping ffmpeg.

- `toAudio(buffer, ext)` → Promise<Buffer> (mp3)
- `toPTT(buffer, ext)` → Promise<Buffer> (opus)

Example:
```js
const converter = require('../data/converter');
const mp3 = await converter.toAudio(videoBuffer, 'mp4');
```
