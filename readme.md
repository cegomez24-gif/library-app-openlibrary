# Library App - Open Library API

Aplicación para consultar libros desde la API de Open Library.

## Requisitos
- Node.js (versión 14 o superior)

## Instalación
1. Abre una terminal en la carpeta del proyecto
2. Instala las dependencias:
   ```bash
   npm install
   ```

## Ejecución
1. Inicia el servidor:
   ```bash
   npm start
   ```
2. Abre tu navegador y visita: http://localhost:44502

## Uso
1. Escribe el título de un libro en el campo de texto (ej: "The Hobbit", "Don Quixote")
2. Haz clic en el botón "Consultar"
3. Los datos de la API se mostrarán en formato JSON

## API utilizada
- **Open Library Search API**: `https://openlibrary.org/search.json`
- No requiere token ni API key
- Parámetro principal: `title` (título del libro a buscar)
- Documentación: https://openlibrary.org/developers/api




## API utilizada
- Para abrir o consultar las portadas mediante esta URL:  https://covers.openlibrary.org/b/id/numerocover
- Ejemplo: https://covers.openlibrary.org/b/id/284565-M.jpg
- S: Tamaño Pequeño
- M: Tamaño Mediano
- L: Tamaño Grande
- se encuentra por medio de : cover_i: 284565 como base de ejemplo para abrir la portada