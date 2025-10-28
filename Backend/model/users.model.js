// models/User.js
const { sql, connect } = require('../config/db');
const bcrypt = require('bcryptjs');

class User {
    static async create(username, email, password) {
        const hashedPassword = await bcrypt.hash(password, 10);
        const pool = await connect();
        try {
            const request = pool.request();
            request.input('username', sql.NVarChar, username);
            request.input('email', sql.NVarChar, email);
            request.input('password', sql.NVarChar, hashedPassword);
            const result = await request.query(
                `INSERT INTO Users (username, email, password) VALUES (@username, @email, @password)`
            );
            return result.rowsAffected[0] > 0;
        } catch (err) {
            console.error('Error creating user:', err);
            throw err;
        } finally {
            pool.close();
        }
    }

    static async findByEmail(email) {
        const pool = await connect();
        try {
            const request = pool.request();
            request.input('email', sql.NVarChar, email);
            const result = await request.query(
                `SELECT * FROM Users WHERE email = @email`
            );
            return result.recordset[0];
        } catch (err) {
            console.error('Error finding user by email:', err);
            throw err;
        } finally {
            pool.close();
        }
    }
}

module.exports = User;