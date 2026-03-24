const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/quiz_app_db';

mongoose.connect(MONGO_URI)
    .then(async () => {
        console.log('Connected to MongoDB for seeding');
        const exists = await User.findOne({ username: 'admin' });
        if (!exists) {
            await User.create({ username: 'admin', password: 'admin123', role: 'Admin' });
            console.log('✅ Admin user seeded: admin / admin123');
        } else {
            console.log('Admin user already exists');
        }

        const teacherExists = await User.findOne({ username: 'teacher' });
        if (!teacherExists) {
            await User.create({ username: 'teacher', password: 'teacher123', role: 'Teacher' });
            console.log('✅ Teacher user seeded: teacher / teacher123');
        } else {
            console.log('Teacher user already exists');
        }
        process.exit(0);
    })
    .catch(err => {
         console.error('❌ Error seeding user:', err);
         process.exit(1);
    });
