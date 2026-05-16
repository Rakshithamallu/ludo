const { poolPromise, sql } = require('./database/db');
const fs = require('fs');
const path = require('path');

async function setupDatabase() {
    try {
        console.log('Starting Database Setup...');
        const pool = await poolPromise;
        const schemaPath = path.join(__dirname, 'database', 'schema.sql');
        let schema = fs.readFileSync(schemaPath, 'utf8');

        // Remove CREATE DATABASE and USE commands for the node script
        schema = schema.replace(/CREATE DATABASE[\s\S]*?GO/i, '');
        schema = schema.replace(/USE[\s\S]*?GO/i, '');

        const commands = schema.split(/^GO/m);

        for (let command of commands) {
            command = command.trim();
            if (command) {
                console.log('Executing command...');
                await pool.request().query(command);
            }
        }

        console.log('Database Setup Completed Successfully!');
        process.exit(0);
    } catch (err) {
        console.error('Database Setup Failed:', err);
        process.exit(1);
    }
}

setupDatabase();
