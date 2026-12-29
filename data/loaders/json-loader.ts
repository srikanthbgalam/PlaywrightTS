import fs from 'node:fs';
import path from 'node:path';

/**
 * Reads and parses a JSON test data file.
 */
export function loadJson<T>(fileName: string): T {
  const filePath = path.resolve(process.cwd(), 'data/test-data', fileName);

  const fileContent = fs.readFileSync(filePath, 'utf-8');

  return JSON.parse(fileContent) as T;
}
