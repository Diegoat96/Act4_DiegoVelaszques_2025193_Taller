import { mkdir, writeFile } from "fs/promises";
import { join } from "path";
import { performance } from "perf_hooks";

const API_URL = "https://jsonplaceholder.typicode.com/posts";
const TIMEOUT_MS = 5000;
const OUTPUT_DIR = "data";
const OUTPUT_FILE = "output.json";

class ApiError extends Error {
  constructor(type, message) {
    super(message);
    this.type = type;
  }
}

async function fetchPosts() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  const t0 = performance.now();

  let response;
  try {
    response = await fetch(API_URL, { signal: controller.signal });
  } catch (err) {
    clearTimeout(timeout);
    if (err.name === "AbortError") {
      throw new ApiError("REQUEST_TIMEOUT", `La peticion excedio ${TIMEOUT_MS}ms`);
    }
    if (err.cause?.code === "ENOTFOUND") {
      throw new ApiError("DNS_RESOLUTION_FAILED", `No se pudo resolver el hostname: ${err.cause.hostname}`);
    }
    throw new ApiError("NETWORK_ERROR", err.message);
  } finally {
    clearTimeout(timeout);
  }

  const t1 = performance.now();

  if (!response.ok) {
    throw new ApiError("HTTP_ERROR", `Status ${response.status}: ${response.statusText}`);
  }

  let raw;
  try {
    raw = await response.json();
  } catch {
    throw new ApiError("PARSE_ERROR", "La respuesta no es JSON valido");
  }

  if (!Array.isArray(raw) || raw.length === 0) {
    throw new ApiError("INVALID_DATA_FORMAT", "Se esperaba un array con registros");
  }

  const t2 = performance.now();

  const data = raw.map((item) => ({
    id: item.id,
    title: item.title,
    userId: item.userId,
  }));

  const dirPath = join(process.cwd(), OUTPUT_DIR);
  const filePath = join(dirPath, OUTPUT_FILE);

  await mkdir(dirPath, { recursive: true });
  const output = {
    metadata: {
      source: API_URL,
      totalRecords: data.length,
      fetchedAt: new Date().toISOString(),
      fieldsExtracted: ["id", "title", "userId"],
    },
    data,
  };
  await writeFile(filePath, JSON.stringify(output, null, 2), "utf-8");

  const t3 = performance.now();

  return {
    totalRecords: data.length,
    filePath,
    times: {
      network: t1 - t0,
      processing: t2 - t1,
      disk: t3 - t2,
      total: t3 - t0,
    },
  };
}

export { fetchPosts, ApiError };
