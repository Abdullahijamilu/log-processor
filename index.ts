// index.ts
import { parseLogLine } from './parser.ts'; // Note the .js extension in imports!

const sampleLog = "[2026-08-17] ERROR: Database connection failed";
const result = parseLogLine(sampleLog);

console.log("Parsed Output:", result);