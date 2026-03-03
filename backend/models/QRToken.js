
const mongoose = require('mongoose');

const QRTokenSchema = new mongoose.Schema({
    student_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    token: String,
    expiration_time: Date
});

module.exports = mongoose.model('QRToken', QRTokenSchema);
