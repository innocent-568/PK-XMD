## lib/groupevents.js

`GroupEvents(client, update)` handles group joins, leaves, promotions and demotions when enabled in `config.js`.

Example:
```js
const GroupEvents = require('../lib/groupevents');
conn.ev.on('group-participants.update', (update) => GroupEvents(conn, update));
```
