const mongoose = require('mongoose');
const VulnerabilidadSchema = new mongoose.Schema({
    cve: { type: String, required: true },
    riesgo: { type: String, required: true },
    softwareAfectado: { type: String, required: true },
    solucion: { type: String, required: true }
});
module.exports = mongoose.model('Vulnerabilidad', VulnerabilidadSchema);
