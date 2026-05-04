import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function query<T = any>(sql: string): Promise<T[]> {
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
    } catch (parseError) {
        console.error('Failed to parse DB output:', stdout);
        return [];
    }
  } catch (error) {
    console.error('DB Execution Error:', error);
    throw error;
  }
}
