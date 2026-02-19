const mongoose = require('mongoose');
const IncidenteSchema = new mongoose.Schema({
    titulo: { type: String, required: true },
    severidad: { type: String, required: true },
    descripcion: { type: String, required: true },
    fecha: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Incidente', IncidenteSchema);
