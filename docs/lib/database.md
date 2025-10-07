## lib/database.js

- Exposes Sequelize instance `DATABASE` configured from `process.env.DATABASE_URL` or SQLite `./database.db`.

Usage:
```js
const { DATABASE } = require('../lib/database');
const Users = DATABASE.define('Users', { name: DataTypes.STRING });
await Users.sync();
```
