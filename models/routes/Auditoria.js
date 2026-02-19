const mongoose = require('mongoose');

const AuditoriaSchema = new mongoose.Schema({
    fecha: { type: Date, default: Date.now },
    auditor: { type: String, required: true },
    hallazgos: { type: String, required: true },
    departamento: { type: String, required: true }
});

module.exports = mongoose.model('Auditoria', AuditoriaSchema);
