const fs = require('fs');
module.exports = (msg) => {
    fs.appendFileSync(__dirname + '/debug.log', new Date().toISOString() + ' - ' + msg + '\n');
};
