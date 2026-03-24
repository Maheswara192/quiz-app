require('dotenv').config();
const mongoose = require('mongoose');
const Keyword = require('./models/Keyword');
const Chapter = require('./models/Chapter');

async function testQuery() {
    await mongoose.connect(process.env.MONGO_URI);
    
    try {
        const chapter = await Chapter.findOne({ grade: 'Grade 10', subject: 'P.S' });
        if (!chapter) {
            console.log("No chapter found for P.S!");
            return;
        }
        
        console.log(`Testing with Chapter: ${chapter.title} (ID: ${chapter._id})`);
        
        // 1. Query with Type ObjectId (should work)
        const res1 = await Keyword.find({ chapter_id: chapter._id });
        console.log(`With ObjectId: found ${res1.length} keywords.`);
        
        // 2. Query with String ID (what req.params offers)
        const stringId = chapter._id.toString();
        const res2 = await Keyword.find({ chapter_id: stringId });
        console.log(`With String ID: found ${res2.length} keywords.`);
        
        if (res1.length > 0 && res2.length === 0) {
            console.log("\n🚨 BUG SPOTTED: Mongoose is NOT auto-casting in this query!");
            console.log("We must update server.js to use new mongoose.Types.ObjectId(chapterId).");
        } else if (res1.length === 0) {
            console.log("\n🚨 Chapter has no keywords at all in full match!");
        } else {
            console.log("\n✅ Mongoose auto-casting works correctly. The issue is likely elsewhere (e.g. frontend).");
        }
        
    } catch (err) {
        console.error(err);
    } finally {
        await mongoose.disconnect();
    }
}

testQuery();
