
const mongoose = require('mongoose');

const StudentProfileSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    personal_data: Object,
    verification_status: { type: String, default: 'Draft' }
});

module.exports = mongoose.model('StudentProfile', StudentProfileSchema);
