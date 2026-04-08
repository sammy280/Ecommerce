const mysql = require('mysql2');
const dotenv = require('dotenv');
dotenv.config();

const pool = mysql.createPool({
host: process.env.DB_HOST,
user: process.env.DB_USER,
name: process.env.DB_NAME,
password: process.env.PASSWORD
});

module.exports = pool.promise();