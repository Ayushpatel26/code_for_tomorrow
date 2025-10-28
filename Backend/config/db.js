// config/db.js
const sql = require('mssql');
require('dotenv').config();

const config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    options: {
        encrypt: true, // For Azure SQL Database
        trustServerCertificate: true // Change to false for production with a trusted certificate
    }
};

const pool = new sql.ConnectionPool(config);

module.exports = {
    sql,
    connect: async () => {
        try {
            await pool.connect();
            console.log('Connected to MSSQL database');
            return pool;
        } catch (err) {
            console.error('Database connection failed:', err);
            process.exit(1);
        }
    }
};