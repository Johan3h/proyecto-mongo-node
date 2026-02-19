const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// Importamos uno de tus modelos para la consulta sencilla
const Incidente = require('./models/Incidente');

// 1. Conexión a MongoDB (Local)
const MONGO_URI = 'mongodb://127.0.0.1:27017/seguridad_db';

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ Conectado a la BD exitosamente'))
    .catch(err => console.error('❌ Error al conectar a MongoDB:', err));

// 2. Consulta sencilla (Requisito de la evaluación)
app.get('/prueba-conexion', async (req, res) => {
    try {
        const incidentes = await Incidente.find().limit(1);
        res.json({ mensaje: "Consulta realizada con éxito", datos: incidentes });
    } catch (error) {
        res.status(500).send("Error en la consulta");
    }
});

// 3. Inicio del servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
    console.log('Presiona Ctrl + C para detener el servidor');
});
