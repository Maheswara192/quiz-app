const mongoose = require('mongoose');
const User = require('./models/User');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/quiz_app_db';

async function seed() {
    try {
        await mongoose.connect(MONGO_URI);
        
        const teacherDataPath = path.join(__dirname, '../frontend/src/data/teacherData.js');
        const content = fs.readFileSync(teacherDataPath, 'utf8');
        const names = [...content.matchAll(/name:\s*'([^']+)'/g)].map(m => m[1]);
        
        console.log(`Found ${names.length} teachers in teacherData.js.`);
        
        for (const name of names) {
            // Standardize username: lowercase, remove spaces
            const uname = name.toLowerCase().replace(/\s+/g, '');
            const exists = await User.findOne({ username: uname });
            
            if (!exists) {
                await User.create({ username: uname, password: uname, role: 'Teacher' });
                console.log(`✅ Created account for: ${name} (${uname})`);
            } else {
                console.log(`Skipped, already exists: ${uname}`);
            }
        }
        
        console.log('Seeding finished successfully.');
        process.exit(0);
    } catch (err) {
        console.error('Seeding Error:', err);
        process.exit(1);
    }
}

seed();
