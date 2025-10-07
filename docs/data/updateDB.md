## data/updateDB.js

Stores a single `commitHash` for update tracking.

Exports:
- `UpdateDB` (Sequelize model)
- `setCommitHash(hash)`
- `getCommitHash()`

Example:
```js
const { setCommitHash } = require('../data/updateDB');
await setCommitHash('abc1234');
```
