const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function setup() {
    try {
        console.log('Connecting to MySQL...');
        // Connect without database selected to allow creating it
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            multipleStatements: true
        });

        console.log('Connected. Reading schema.sql...');
        const sqlPath = path.join(__dirname, 'schema.sql');
        const sql = fs.readFileSync(sqlPath, 'utf8');

        console.log('Executing SQL commands...');
        await connection.query(sql);

        console.log('✅ Database setup completed successfully!');
        console.log('Database "embliss_db" and table "preorders" are ready.');

        await connection.end();
    } catch (err) {
        console.error('❌ Error setting up database:', err.message);
        if (err.code === 'ER_ACCESS_DENIED_ERROR') {
            console.error('Hint: Check your DB_USER and DB_PASSWORD in the .env file.');
        }
    }
}

setup();
