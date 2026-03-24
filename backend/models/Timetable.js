const mongoose = require('mongoose');

const timetableSchema = new mongoose.Schema({
    grade: { type: String, required: true, unique: true }, // 'Grade 10'
    schedule: [
        {
            subject: { type: String, required: true },
            teacher: { type: String, required: true }
        }
    ]
});

module.exports = mongoose.model('Timetable', timetableSchema);
