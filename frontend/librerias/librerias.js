/**
 * Módulo para consultar libros desde la API de Open Library
 */

// Importar la configuración desde config.js
import { CONFIG } from "../config.js";

/**
 * Función para consultar libros por título desde la API de Open Library
 * @param {string} titulo - Título del libro a buscar
 * @param {Function} mostrarResultado - Función para mostrar el resultado en pantalla
 * @param {Function} mostrarError - Función para mostrar mensajes de error
 * @returns {Promise<object|null>} Datos de libros o null en caso de error
 */
async function consultarLibro(titulo, mostrarResultado, mostrarError) {
  // Validar que el título no esté vacío
  if (!titulo || titulo.trim() === "") {
    mostrarError("Ingrese un título de libro");
    return null;
  }

  // Mostrar mensaje de carga
  mostrarError(`Consultando libros para "${titulo}"...`);

  // Construir los parámetros: buscar por título, limitar a 5 resultados
  const params = `title=${encodeURIComponent(titulo.trim())}&limit=5`;

  console.log(
    "Consultando API:",
    `${CONFIG.OPENLIBRARY_API_BASE_URL}?${params}`,
  );

  try {
    // Consultar la API de Open Library a través del proxy
    const response = await fetch(
      `${CONFIG.OPENLIBRARY_API_BASE_URL}?${params}`,
    );

    console.log("Respuesta recibida:", response.status, response.statusText);

    // Verificar si la respuesta es exitosa
    if (!response.ok) {
      const errorText = await response.text();
      console.error("Cuerpo de error:", errorText);
      throw new Error(
        `Error en la API: ${response.status} - ${response.statusText} - ${errorText}`,
      );
    }

    // Parsear la respuesta JSON
    const data = await response.json();

    console.log("Datos recibidos:", data);

    // Validar si la búsqueda no encontró resultados (equivalente a un "no encontrado")
    if (!data.docs || data.docs.length === 0 || data.numFound === 0) {
      // Limpiar el contenedor de resultados
      mostrarResultado("");
      // Mostrar mensaje de error en rojo indicando que no hubo resultados
      mostrarError(`Error 404: No se encontraron libros para "${titulo}"`);
      return null;
    }

    // Convertir los datos a formato JSON con sangría para legibilidad
    const resultadoTexto = JSON.stringify(data, null, 2);

    // Mostrar el resultado en pantalla usando textContent (evita XSS)
    mostrarResultado(resultadoTexto);
    // Limpiar el mensaje de error
    mostrarError("");

    // Retornar los datos
    return data;
  } catch (error) {
    console.error("Error en la consulta:", error);
    // Mostrar el mensaje de error en pantalla
    mostrarResultado('');
    mostrarError(`Error: ${error.message}`);
    return null;
  }
}

// Exportar la función para que pueda ser usada desde otros módulos
export { consultarLibro };
