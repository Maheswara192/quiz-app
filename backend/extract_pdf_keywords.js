require('dotenv').config();
const axios = require('axios');
const pdfParse = require('pdf-parse');
const keywordExtractor = require('keyword-extractor');
const mongoose = require('mongoose');
const Chapter = require('./models/Chapter');
const Keyword = require('./models/Keyword');

// Mapping to official SCERT domains since the proxy is a frontend Vite feature
// The backend needs to fetch the PDF directly.
const TEXTBOOK_LINKS = {
    'Grade 10': {
        'Telugu': 'https://scert.telangana.gov.in/pdf/publication/ebooks2019/10%20telugu%20fl%202025-26.pdf',
        'Hindi': 'https://scert.telangana.gov.in/pdf/publication/ebooks2019/sl%20x%20hindi%202025-26.pdf',
        'English': 'https://scert.telangana.gov.in/pdf/publication/ebooks2019/10%20english%202025-26.pdf',
        // Maths and Social are Google Drive links, which can't be easily parsed this way
        'N.S': 'https://scert.telangana.gov.in/pdf/publication/ebooks2019/x%20biology%20em%202025-26.pdf',
        'P.S': 'https://scert.telangana.gov.in/pdf/publication/ebooks2019/x%20physical%20science%20em%202025-26.pdf',
    }
};

const GRADE = process.argv[2] || 'Grade 10';
const SUBJECT = process.argv[3] || 'English';
const MAX_KEYWORDS = 10;

async function extractKeywords() {
    const pdfUrl = TEXTBOOK_LINKS[GRADE]?.[SUBJECT];
    if (!pdfUrl) {
        console.error(`❌ No direct PDF URL mapped for ${GRADE} - ${SUBJECT}.`);
        console.error(`   Google Drive links cannot be automatically parsed.`);
        process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI);

    try {
        console.log(`\n📚 1. Checking Database for Chapters in ${GRADE} - ${SUBJECT}...`);
        const chapters = await Chapter.find({ grade: GRADE, subject: SUBJECT }).sort({ chapter_index: 1 });
        
        if (chapters.length === 0) {
            console.error('❌ No chapters found in the database. Please visit the lesson page in your browser first to auto-populate the database.');
            process.exit(1);
        }

        console.log(`\n📥 2. Downloading ${SUBJECT} Textbook PDF from SCERT...`);
        console.log(`   URL: ${pdfUrl}`);
        
        // Fetch the PDF as an array buffer
        const response = await axios.get(pdfUrl, { responseType: 'arraybuffer' });
        const pdfBuffer = Buffer.from(response.data);

        console.log('\n📖 3. Parsing PDF Text...');
        const pdfData = await pdfParse(pdfBuffer);
        const rawText = pdfData.text;
        
        console.log(`   Loaded ${pdfData.numpages} pages of text.`);
        
        // Split text roughly by pages using common page break patterns or just dividing it up
        // pdf-parse doesn't strictly give us page-by-page arrays easily, but it maintains relative order.
        // We will do a generic extraction on the block of text occurring between roughly the lesson start and the next lesson start.
        
        // A very rough heuristic: split the entire text by the words "Chapter" or by the Titles.
        // For a more robust approach, we'll search for the chapter title in the text and extract the next X words.
        
        console.log('\n🧠 4. Extracting Keywords per Chapter...');
        
        for (let i = 0; i < chapters.length; i++) {
            const currentChapter = chapters[i];
            console.log(`\n   Processing Chapter: "${currentChapter.title}"`);
            
            // Try to find where this chapter starts and ends in the giant string of text
            let startIndex = rawText.indexOf(currentChapter.title);
            if (startIndex === -1) {
                // If the exact title isn't found, search case-insensitively or just use a chunk
                startIndex = rawText.toLowerCase().indexOf(currentChapter.title.toLowerCase());
            }

            let extractedTextStr = "";
            if (startIndex !== -1) {
                // Determine end point
                let endIndex = -1;
                if (i + 1 < chapters.length) {
                    const nextChapter = chapters[i + 1];
                    endIndex = rawText.indexOf(nextChapter.title, startIndex + currentChapter.title.length);
                    if (endIndex === -1) {
                        endIndex = rawText.toLowerCase().indexOf(nextChapter.title.toLowerCase(), startIndex + currentChapter.title.length);
                    }
                }
                
                if (endIndex !== -1 && endIndex > startIndex) {
                    extractedTextStr = rawText.substring(startIndex, endIndex);
                } else {
                    // Grab the next 15000 characters if we can't find the next chapter
                    extractedTextStr = rawText.substring(startIndex, startIndex + 15000);
                }
            } else {
                 console.log(`     ⚠️ Could not locate title in text, using fallback extraction on chapter name.`);
                 extractedTextStr = currentChapter.title; // Fallback to just extracting from title
            }

            // Extract NLP Keywords
            const extractionResult = keywordExtractor.extract(extractedTextStr, {
                language: "english",
                remove_digits: true,
                return_changed_case: true,
                remove_duplicates: true
            });

            // Filter out very short generic words and take top N
            const salientWords = extractionResult
                .filter(word => word.length > 3) 
                .slice(0, MAX_KEYWORDS);

            console.log(`     Found ${salientWords.length} highly relevant terms.`);

            // Insert into Database
            let addedCount = 0;
            for (const word of salientWords) {
                const capitalizedWord = word.charAt(0).toUpperCase() + word.slice(1);
                
                // Explain based on context
                const explanation = `A key concept extracted from the "${currentChapter.title}" lesson.`;

                const existing = await Keyword.findOne({ chapter_id: currentChapter._id, word: capitalizedWord });
                if (!existing) {
                    await Keyword.create({ chapter_id: currentChapter._id, word: capitalizedWord, explanation });
                    addedCount++;
                }
            }
            console.log(`     ✅ Inserted ${addedCount} new keywords into database.`);
        }

        console.log('\n🎉 Extraction and Database Sync Complete!');

    } catch (err) {
        console.error('❌ Error during extraction:', err.message);
    } finally {
        await mongoose.disconnect();
    }
}

extractKeywords();
