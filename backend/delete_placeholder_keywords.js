require('dotenv').config();
const mongoose = require('mongoose');
const Keyword = require('./models/Keyword');

async function deletePlaceholders() {
    await mongoose.connect(process.env.MONGO_URI);
    
    try {
        console.log('Searching for placeholder keywords to delete...');
        const placeholders = ['Definition', 'Important Points', 'Summary'];
        
        const result = await Keyword.deleteMany({ word: { $in: placeholders } });
        console.log(`✅ Deleted ${result.deletedCount} placeholder keywords from Database.`);
    } catch (err) {
        console.error('Error deleting placeholders:', err);
    } finally {
        await mongoose.disconnect();
    }
}

deletePlaceholders();
