const mysql = require('mysql2');
const util = require('util');

const conn = mysql.createConnection({
    host: "localhob57kbu2dw3muacnls2cf-mysql.services.clever-cloud.com",
    user: "u3uxz3frh51uow3b",
    password: "rkD2zm2kyDeLz1X0xHZZMoot",
    database: "b57kbu2dw3muacnls2cf"
});

// FIX: bind connection to query
const exe = util.promisify(conn.query).bind(conn);



module.exports = exe;