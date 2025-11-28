const bcrypt = require('bcryptjs');
const hash = bcrypt.hashSync('jerapahduduk', 10);
console.log(hash);