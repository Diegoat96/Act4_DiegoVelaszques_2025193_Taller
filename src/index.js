import { fetchPosts, ApiError } from "./services/apiClient.js";
import { logError } from "./utils/logger.js";

function printTimes(times) {
  console.log("=== Medicion de tiempos ===");
  console.log(`Peticion de red:    ${times.network.toFixed(2)} ms`);
  console.log(`Procesamiento:      ${times.processing.toFixed(2)} ms`);
  console.log(`Escritura en disco: ${times.disk.toFixed(2)} ms`);
  console.log(`Total:              ${times.total.toFixed(2)} ms`);
}

async function main() {
  try {
    const result = await fetchPosts();
    console.log(`Registros procesados: ${result.totalRecords}`);
    printTimes(result.times);
    console.log(`Archivo generado: ${result.filePath}`);
  } catch (err) {
    if (err instanceof ApiError) {
      console.error(`[ERROR - ${err.type}] ${err.message}`);
      await logError(err.type, err.message);
    } else {
      console.error(`[ERROR - UNEXPECTED] ${err.message}`);
      await logError("UNEXPECTED", err.message);
    }
    process.exitCode = 1;
  }
}

main();
