const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const backupDir = path.join(__dirname, 'db_backup');
if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir);
}

// Models
const Chapter = require('./models/Chapter');
const Keyword = require('./models/Keyword');
const Admission = require('./models/Admission');
const Attendance = require('./models/Attendance');
const User = require('./models/User');
const Timetable = require('./models/Timetable');

const models = { Chapter, Keyword, Admission, Attendance, User, Timetable };

async function dump() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected for Backup');

        for (const [name, model] of Object.entries(models)) {
            const data = await model.find({});
            const filePath = path.join(backupDir, `${name.toLowerCase()}.json`);
            fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
            console.log(`Saved ${data.length} records to ${name.toLowerCase()}.json`);
        }

        console.log('✅ Backup complete!');
        process.exit(0);
    } catch (err) {
        console.error('❌ Backup failed:', err);
        process.exit(1);
    }
}

dump();
