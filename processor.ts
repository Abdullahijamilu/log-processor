import { readFile, writeFile, readdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { parseLogLine, LogEntry } from './parser.js';

export interface LogSummary {
    totalLogs: number;
    errorCount: number;
    warnCount: number;
    infoCount: number;
}

// async function processLogFiles() {
//     const logDir = './logs';

//     try {
//         // read all entries 
//         const entries = await readdir(logDir, { withFileTypes: true });

//         //filter out files that are not logs
//         const logFiles = entries
//             .filter(entry => entry.isFile() && extname(entry.name) === '.log')
//             .map(entry => join(logDir, entry.name));
//         console.log('Found log files:', logFiles);

//         //we proccesing the log files
//         return logFiles;
//     } catch (error) {
//         console.error('Error reading the logs directory:', error);
//         throw error;
//     }
// }
// processLogFiles();

// Example of how it fits into your code:
async function processLogFiles() {
    const logDir = './logs';

    try {
        const entries = await readdir(logDir, { withFileTypes: true });
        const logFiles = entries
            .filter(entry => entry.isFile() && extname(entry.name) === '.log')
            .map(entry => join(logDir, entry.name));


        const totalMetrics = {
            totalErrors: 0,
            totalLines: 0,
            infoCount: 0
        };


        const jsonString = JSON.stringify(totalMetrics, null, 2);
        await writeFile('report.json', jsonString, 'utf-8');
        console.log('Report generated at report.json');

        return logFiles;
    } catch (error) {
        console.error('Error reading the logs directory or writing report:', error);
        throw error;
    }
}



export async function processLogFile(filePath: string): Promise<LogSummary> {
    // 1. Asynchronously read file contents (Non-blocking I/O)
    const fileContent = await readFile(filePath, 'utf-8');

    const lines = fileContent.split('\n');

    const summary: LogSummary = {
        totalLogs: 0,
        errorCount: 0,
        warnCount: 0,
        infoCount: 0,
    };

    for (const line of lines) {
        const entry = parseLogLine(line);
        if (!entry) continue;

        summary.totalLogs++;
        if (entry.level === 'ERROR') summary.errorCount++;
        if (entry.level === 'WARN') summary.warnCount++;
        if (entry.level === 'INFO') summary.infoCount++;
    }
    return summary;
}
