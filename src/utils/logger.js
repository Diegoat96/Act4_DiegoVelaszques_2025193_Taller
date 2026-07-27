import { appendFile, mkdir } from "fs/promises";
import { join } from "path";

async function logError(type, message) {
  const dir = join(process.cwd(), "data");
  await mkdir(dir, { recursive: true });
  const line = `[${new Date().toISOString()}] [${type}] ${message}\n`;
  await appendFile(join(dir, "errors.log"), line, "utf-8");
}

export { logError };
