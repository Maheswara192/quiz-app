const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema({
    // Student Information
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    dob: { type: Date, required: true },
    gender: { type: String, required: true },
    bloodGroup: { type: String, required: true },
    aadhaar: { type: String, required: true, trim: true },
    religion: { type: String, trim: true },

    // Academic Information
    applyingGrade: { type: String, required: true },
    previousSchool: { type: String, required: true, trim: true },
    previousPercentage: { type: Number },
    academicYear: { type: String, required: true, trim: true },

    // Parent / Guardian Information
    fatherName: { type: String, required: true, trim: true },
    motherName: { type: String, required: true, trim: true },
    parentPhone: { type: String, required: true, trim: true },
    parentEmail: { type: String, required: true, trim: true },
    parentOccupation: { type: String, trim: true },

    // Address
    street: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    pinCode: { type: String, required: true, trim: true },

    // Medical / Additional
    medicalConditions: { type: String, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Admission', admissionSchema);
