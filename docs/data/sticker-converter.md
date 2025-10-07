## data/sticker-converter.js

- `convertStickerToImage(stickerBuffer)` → Promise<Buffer> (PNG)

Example:
```js
const StickerConverter = require('../data/sticker-converter');
const png = await StickerConverter.convertStickerToImage(webpBuffer);
```
