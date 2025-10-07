## data/store.js

JSON-based persistence in `./store/` directory.

Exports:
- `saveContact(jid, name)`
- `getContacts()`
- `saveMessage(message)` (augmented to also count messages)
- `loadMessage(id)`
- `getName(jid)`
- `saveGroupMetadata(jid, client)`
- `getGroupMetadata(jid)`
- `saveMessageCount(message)`
- `getInactiveGroupMembers(jid)`
- `getGroupMembersMessageCount(jid)`
- `getChatSummary()`

Example:
```js
const { saveMessage, getGroupMetadata } = require('../data/store');
await saveMessage(msg);
const meta = await getGroupMetadata(jid);
```
