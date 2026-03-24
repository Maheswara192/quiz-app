const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Admission = require('./models/Admission');

const app = express();
app.use(cors());
app.use(express.json());

// Add the endpoint exactly as in server.js
app.post('/api/admissions', async (req, res) => {
    try {
        const admission = await Admission.create(req.body);
        res.status(201).json(admission);
    } catch (err) {
        console.error('❌ Error creating admission:', err);
        res.status(500).json({ error: 'Server error creating admission application' });
    }
});

const PORT = 5005; // Use a different port for testing

async function runTest() {
    try {
        // 1. Connect to DB
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB for testing');

        // 2. Start server
        const server = app.listen(PORT, async () => {
            console.log(`🚀 Test Server listening on port ${PORT}`);

            const axios = require('axios');
            const dummyData = {
                firstName: 'Test', lastName: 'User',
                dob: '2015-01-01', gender: 'Male', bloodGroup: 'O+',
                aadhaar: '123412341234', religion: 'Other',
                applyingGrade: 'Grade 5', previousSchool: 'Old School',
                academicYear: '2025-2026',
                fatherName: 'Father', motherName: 'Mother',
                parentPhone: '9876543210', parentEmail: 'test@example.com',
                street: '123 Test St', city: 'TestCity', state: 'TestState', pinCode: '500001'
            };

            try {
                const response = await axios.post(`http://localhost:${PORT}/api/admissions`, dummyData);
                console.log('\n📥 Response Status:', response.status);
                console.log('📥 Response Data ID:', response.data._id);
                console.log('✅ TEST PASSED: Admission record saved!');
                
                // Cleanup dummy data
                await Admission.findByIdAndDelete(response.data._id);
                console.log('🧹 Cleaned up test data');
            } catch (err) {
                console.error('❌ TEST FAILED:', err.message);
            } finally {
                server.close(() => {
                    console.log('🔌 Test Server closed');
                    mongoose.disconnect();
                    process.exit(0);
                });
            }
        });

    } catch (err) {
        console.error('❌ Setup Error:', err);
        process.exit(1);
    }
}

runTest();
