## data/antidel.js

Sequelize model and helpers for anti-delete feature.

Exports:
- `AntiDelDB` (Sequelize model)
- `initializeAntiDeleteSettings()`
- `setAnti(status: boolean)`
- `getAnti()` → Promise<boolean>

Example:
```js
const { getAnti, setAnti } = require('../data/antidel');
if (!(await getAnti())) await setAnti(true);
```
