const express = require('express');
const cors = require('cors');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
const PORT = process.env.PORT || 44502;
const OPENLIBRARY_API_BASE_URL = 'https://openlibrary.org';

app.use(cors());
app.use(express.static('frontend'));

// Endpoint proxy para /search de Open Library
app.get('/api/library/search', async (req, res) => {
    try {
        const params = new URLSearchParams(req.query).toString();
        const url = `${OPENLIBRARY_API_BASE_URL}/search.json?${params}`;

        console.log('Consultando Open Library:', url);

        const response = await fetch(url);

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Error en Open Library:', response.status, response.statusText, errorText);
            return res.status(response.status).json({ error: response.statusText, details: errorText });
        }

        const data = await response.json();
        console.log('Respuesta de Open Library:', data);

        res.json(data);
    } catch (error) {
        console.error('Error en proxy:', error);
        res.status(500).json({ error: 'Error interno del servidor', details: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor proxy escuchando en http://localhost:${PORT}`);
    console.log(`Abre tu navegador y visita http://localhost:${PORT} para ver la aplicación`);
});
