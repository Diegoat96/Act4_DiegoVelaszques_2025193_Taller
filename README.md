Act 4 - Consumo de API Publica y Persistencia en JSON

Actividad  que consiste en consumir una API publica con Fetch nativo de Node 18+, procesar la respuesta, guardar los datos en un archivo JSON y medir tiempos de ejecucion, todo con manejo de errores asincrono.

API consumida

Se usa JSONPlaceholder (https://jsonplaceholder.typicode.com/posts), una API publica sin autenticacion que devuelve 100 posts con los campos id, title, userId y body.

Requisitos

- Node.js 18 o superior (Fetch nativo)
- pnpm

Instalacion

    pnpm install

Ejecucion

    pnpm run dev

Estructura del proyecto

    Act4_DiegoVelaszques_Taller/
    ├── package.json
    ├── README.md
    ├── src/
    │   ├── index.js
    │   ├── utils/
    │   │   └── logger.js
    │   └── services/
    │       └── apiClient.js
    └── data/
        ├── output.json
        └── errors.log

JSON generado (data/output.json)

    {
      "metadata": {
        "source": "https://jsonplaceholder.typicode.com/posts",
        "totalRecords": 100,
        "fetchedAt": "2026-07-26T00:00:00.000Z",
        "fieldsExtracted": ["id", "title", "userId"]
      },
      "data": [
        {
          "id": 1,
          "title": "sunt aut facere repellat...",
          "userId": 1
        }
      ]
    }

El archivo output.json solo se genera o actualiza cuando el script termina sin errores. Si ocurre un error en cualquier punto del flujo, el archivo no se crea ni se modifica.

Medicion de tiempos

El script muestra en consola cuatro mediciones en milisegundos: peticion de red, procesamiento, escritura en disco y total.

Manejo de errores

Los errores se guardan en el archivo data/errors.log con fecha y hora. Cuando ocurre un error, el script lo muestra en consola con el formato [ERROR - TIPO] mensaje, lo registra en data/errors.log y termina la ejecucion con codigo de salida 1.

Escenarios de error

Se prueban por consola modificando el codigo o las condiciones antes de ejecutar:

| Escenario                   | Tipo de error          | Como simular                                                         |
|-----------------------------|------------------------|----------------------------------------------------------------------|
| DNS no resuelve             | DNS_RESOLUTION_FAILED  | Cambiar API_URL a una URL con dominio inexistente                     |
| Timeout                     | REQUEST_TIMEOUT        | Reducir TIMEOUT_MS a 1 ms o usar una URL lenta                       |
| Sin conexion                | NETWORK_ERROR          | Desconectar el equipo de internet antes de ejecutar                   |
| HTTP 404                    | HTTP_ERROR             | Cambiar API_URL a ".../posts/99999"                                  |
| Respuesta no JSON           | PARSE_ERROR            | Usar una URL que devuelva texto plano                                |
| Datos vacios o no array     | INVALID_DATA_FORMAT    | Manipular la respuesta manualmente en el codigo                       |

Manejo de errores y evidencia de pruebas

Cuando el script falla por cualquiera de los escenarios de error, hace tres cosas:

1. Muestra el error en consola con el formato [ERROR - TIPO] mensaje.
2. Agrega una linea en data/errors.log con fecha, hora, tipo y mensaje del error.
3. Termina la ejecucion con codigo de salida 1.

Para revisar la evidencia de los errores probados, abrir el archivo data/errors.log despues de ejecutar el script en alguno de los escenarios descritos en la tabla de abajo. Cada linea corresponde a una ejecucion fallida distinta.

El archivo data/output.json solo se genera o actualiza cuando el script corre sin errores, por lo que su presencia (o ausencia) tambien sirve como evidencia de si la ultima ejecucion fue exitosa o no.