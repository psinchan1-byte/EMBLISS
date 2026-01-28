const { Pool } = require('pg');
require('dotenv').config();

// Preference for DATABASE_URL (standard for Render/Supabase)
const connectionString = process.env.DATABASE_URL;

const pool = new Pool({
    connectionString: connectionString,
    ssl: {
        rejectUnauthorized: false // Required for most cloud DBs like Supabase/Aiven
    }
});

pool.on('connect', () => {
    console.log('Connected to the Cloud PostgreSQL database.');
});

pool.on('error', (err) => {
    console.error('Unexpected error on idle client', err);
    process.exit(-1);
});

// Helper to provide a promise-based execute method similar to mysql2
module.exports = {
    execute: (text, params) => pool.query(text, params),
    pool: pool
};
