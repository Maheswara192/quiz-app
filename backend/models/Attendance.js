const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    date: { type: Date, required: true },
    type: { type: String, enum: ['Student', 'Teacher'], required: true },
    grade: { type: String }, // Optional, only for Student type
    records: [{
        name: { type: String, required: true },
        id: { type: String, required: true }, // RollNo for student, Name for teacher
        status: { type: String, enum: ['Present', 'Absent'], default: 'Present' }
    }]
}, { timestamps: true });

// Compound index to prevent duplicate daily entries for the same type/grade
attendanceSchema.index({ date: 1, type: 1, grade: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
