## lib/msg.js

Exports:
- `sms(conn, webMessage, store)` → normalized message object with helpers
- `downloadMediaMessage(m, filename?)` → Promise<Buffer>

Key helpers on the returned message:
- `reply(text|image|video|audio|sticker, options, type)`
- `sticker(buffer, jid?, options?)`
- `replyimg(buffer|url, caption?, jid?, options?)`
- `imgurl(url, caption, jid?, options?)`
- `forwardMessage(jid, forceForward?, options?)`
- `senddoc(doc, mimetype, jid?, options?)`
- `sendcontact(name, info, number)`
- `react(emoji)`

Example:
```js
const { sms } = require('../lib/msg');
conn.ev.on('messages.upsert', async ({ messages }) => {
  const m = sms(conn, messages[0], store);
  if (m.text === 'hi') await m.reply('Hello!');
});
```
