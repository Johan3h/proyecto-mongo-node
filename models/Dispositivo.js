const mongoose = require('mongoose');
const DispositivoSchema = new mongoose.Schema({
    ip: { type: String, required: true },
    tipo: { type: String, required: true },
    sistemaOperativo: { type: String, required: true },
    estado: { type: String, required: true }
});
module.exports = mongoose.model('Dispositivo', DispositivoSchema);
