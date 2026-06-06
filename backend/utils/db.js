const mysql2 = require('mysql2');

const pool = mysql2.createPool({
    host: 'localhost',
    user:'Rushi',
    password:'manager',
    database:'ratehub'
})

module.exports = pool