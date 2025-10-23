import pool from '../app/db.js';
(async () => {
    try {
        await pool.query('SELECT 1 + 1 AS solution');
        console.log('Connected to the database');
        process.exit(0);
    } catch (error) {
        console.error('Error connecting to the database:', error);
        process.exit(1);
    }
})();

