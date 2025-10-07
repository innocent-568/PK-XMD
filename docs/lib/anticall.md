## lib/anticall.js

Exports default `AntiCall(conn, call)` which rejects incoming calls and can block callers based on simple rules.

Example:
```js
const AntiCall = require('../lib/anticall');
conn.ev.on('call', (call) => AntiCall(conn, call));
```
