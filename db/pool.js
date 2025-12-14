const { Pool } = require('pg')
require('dotenv').config()

const pool = new Pool({
    host: process.env.DBHOST,
    user: process.env.DBUSER,
    database: process.env.DATABASE,
    password: process.env.DBPSD,
    port: process.env.DBPORT,
})
module.exports = pool;