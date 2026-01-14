const express = require('express');
const cors = require('cors');
require('dotenv').config(); // carga variables de entorno

const app = express();
const port = process.env.PORT || 5000;

// Configuración CORS: permite solo el frontend servido por Nginx
app.use(cors({
 origin: 'https://localhost'
}));

// api existente
app.get('/api/saludo', (req, res) => {
 res.json({ mensaje: '¡Hola desde el backend!' });
});

// --- NUEVA API (Punto 4) ---
app.get('/api/servidor', (req, res) => {
 res.json({ mensaje: 'servidor inverso' });
});
// ---------------------------

app.listen(port, () => console.log(`Backend escuchando en ${port}`));