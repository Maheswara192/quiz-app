require('dotenv').config();
const mongoose = require('mongoose');
const Chapter = require('./models/Chapter');
const Keyword = require('./models/Keyword');

const GRADE = 'Grade 10';
const SUBJECT = 'English';

const ENGLISH_10_TEXTS = {
  "Personality Development": "This unit focuses on aspects of personality development, including attitude, self-confidence, and facing challenges.",
  "Wit and Humour": "Stories and anecdotes highlighting the importance and appreciation of wit and humour in life.",
  "Human Relations": "Explores the complexities and beauty of human relationships through various narratives.",
  "Films and Theatre": "An overview of the world of films and theatre, discussing their impact and evolution.",
  "Social Issues": "Addresses contemporary social issues, encouraging critical thinking and awareness.",
  "Bio-diversity": "Lessons on the importance of biodiversity, conservation, and our relationship with nature."
};

async function syncKeywords() {
  await mongoose.connect(process.env.MONGO_URI);

  try {
    console.log(`Checking chapters for ${GRADE} - ${SUBJECT}...`);
    let chapters = await Chapter.find({ grade: GRADE, subject: SUBJECT });

    if (chapters.length === 0) {
        console.log("No chapters found. Inserting default chapters first...");
        const chapterTitles = Object.keys(ENGLISH_10_TEXTS);
        for (let i = 0; i < chapterTitles.length; i++) {
            await Chapter.create({
                grade: GRADE, 
                subject: SUBJECT, 
                title: chapterTitles[i], 
                pdf_page: (i * 15) + 10, 
                chapter_index: i
            });
        }
        console.log("Inserted chapters successfully. Running sync again...");
        chapters = await Chapter.find({ grade: GRADE, subject: SUBJECT });
    }

    for (const chapter of chapters) {
      console.log(`\nProcessing chapter: ${chapter.title} (ID: ${chapter._id})`);
      
      const content = ENGLISH_10_TEXTS[chapter.title];
      if (!content) {
          console.log(`No specific text found for ${chapter.title}, skipping keyword generation.`);
          continue;
      }

      // Generate keywords based on the title/content
      const wordsToAdd = [];
      const titleWords = chapter.title.split(' ');
      
      wordsToAdd.push({
          word: `${titleWords[0]} Meaning`,
          explanation: `The core meaning of ${titleWords[0]} in the context of this English lesson.`
      });

      if (titleWords.length > 1) {
          wordsToAdd.push({
              word: titleWords[1],
              explanation: `Understanding the significance of ${titleWords[1]} as described in the chapter.`
          });
      }

      wordsToAdd.push({
          word: 'Theme summary',
          explanation: content
      });

      console.log(`Adding ${wordsToAdd.length} keywords...`);
      for (const kw of wordsToAdd) {
        // Only insert if it doesn't already exist to avoid duplicates if run multiple times
        const existing = await Keyword.findOne({ chapter_id: chapter._id, word: kw.word });
        if (!existing) {
            await Keyword.create({ chapter_id: chapter._id, word: kw.word, explanation: kw.explanation });
            console.log(`  + Added: ${kw.word}`);
        } else {
            console.log(`  - Skipped (already exists): ${kw.word}`);
        }
      }
    }
    
    console.log("\n✅ Sync complete!");
  } catch (err) {
    console.error("Error syncing:", err.message);
  } finally {
      await mongoose.disconnect();
  }
}

syncKeywords();
