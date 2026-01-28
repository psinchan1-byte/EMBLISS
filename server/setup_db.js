const { Pool } = require('pg');
require('dotenv').config();

async function setup() {
    const pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: {
            rejectUnauthorized: false
        }
    });

    const schema = `
        CREATE TABLE IF NOT EXISTS preorders (
            id SERIAL PRIMARY KEY,
            product_name TEXT NOT NULL,
            product_price DECIMAL(10, 2) NOT NULL,
            customer_name TEXT NOT NULL,
            phone_number TEXT NOT NULL,
            email TEXT NOT NULL,
            gift_wrap TEXT NOT NULL,
            order_status TEXT DEFAULT 'Pending' CHECK (order_status IN ('Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled')),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `;

    console.log('Setting up Cloud PostgreSQL database...');

    try {
        await pool.query(schema);
        console.log('✅ Database setup completed successfully!');
        console.log('PostgreSQL table "preorders" is ready.');
    } catch (err) {
        console.error('❌ Error creating table:', err.message);
    } finally {
        await pool.end();
    }
}

setup();
