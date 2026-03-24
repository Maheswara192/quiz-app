require('dotenv').config();
const mongoose = require('mongoose');
const Chapter = require('./models/Chapter');
const Keyword = require('./models/Keyword');

async function countKeywords() {
    await mongoose.connect(process.env.MONGO_URI);
    
    try {
        const chapters = await Chapter.find({ grade: 'Grade 10', subject: 'P.S' });
        console.log(`Found ${chapters.length} chapters.`);
        
        for (const chapter of chapters) {
            const count = await Keyword.countDocuments({ chapter_id: chapter._id });
            console.log(`- ${chapter.title}: ${count} keywords`);
        }
    } catch (err) {
        console.error(err);
    } finally {
        await mongoose.disconnect();
    }
}

countKeywords();
