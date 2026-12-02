const moment = require('moment');

console.log(`Perth time: ${moment().utcOffset(8).format('YYYY-MM-DD HH:mm:ss')}`);
