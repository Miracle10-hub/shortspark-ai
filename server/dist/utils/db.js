"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.query = query;
const child_process_1 = require("child_process");
const util_1 = require("util");
const execAsync = (0, util_1.promisify)(child_process_1.exec);
async function query(sql) {
    try {
        // Escape single quotes for the shell command
        const escapedSql = sql.replace(/'/g, "'\\''");
        const { stdout, stderr } = await execAsync(`team-db '${escapedSql}'`);
        if (stderr && !stderr.includes('Turso sync')) {
            console.error('DB Error stderr:', stderr);
        }
        if (!stdout || stdout.trim() === '') {
            return [];
        }
        try {
            return JSON.parse(stdout);
        }
        catch (parseError) {
            console.error('Failed to parse DB output:', stdout);
            return [];
        }
    }
    catch (error) {
        console.error('DB Execution Error:', error);
        throw error;
    }
}
