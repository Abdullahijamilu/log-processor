// parser.ts

// 1. Structural Interface
export interface LogEntry {
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR'; // Union type (like a lightweight enum)
  message: string;
}

// 2. Parser Function
export function parseLogLine(rawLine: string): LogEntry | null {
  // Matches strings like: "[2026-08-17] ERROR: Database connection failed"
  const logRegex = /^\[(.*?)\]\s+(INFO|WARN|ERROR):\s+(.*)$/;
  const match = rawLine.match(logRegex);

  // Guard clause if line doesn't match log format
  if (!match) return null;
  console.log(match);
  // Array destructuring (ignoring match[0] which is the full string)
  const [, timestamp, level, message] = match;

  return {
    timestamp,
    level: level as LogEntry['level'], // Type assertion
    message
  };
}