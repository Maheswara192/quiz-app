require('dotenv').config();
const mongoose = require('mongoose');
const Chapter = require('./models/Chapter');
const Keyword = require('./models/Keyword');

async function seedKeywords() {
    await mongoose.connect(process.env.MONGO_URI);
    
    const keywordsData = {
        'Reflection of Light at Curved Surfaces': [
            'Concave Mirror', 'Convex Mirror', 'Focal Length', 'Radius of Curvature', 
            'Magnification', 'Principal Axis', 'Real Image', 'Virtual Image'
        ],
        'Chemical Equations': [
            'Reactants', 'Products', 'Balanced Equation', 'Combination Reaction', 
            'Decomposition Reaction', 'Displacement Reaction', 'Exothermic Reaction', 'Endothermic Reaction'
        ],
        'Acids, Bases and Salts': [
            'pH Scale', 'Litmus Paper', 'Neutralization', 'Strong Acid', 
            'Strong Base', 'Sodium Hydroxide', 'Indicators', 'Salts'
        ],
        'Refraction of Light at Curved Surfaces': [
            'Snell\'s Law', 'Refractive Index', 'Convex Lens', 'Concave Lens', 
            'Optical Center', 'Principal Focus', 'Lens Formula', 'Total Internal Reflection'
        ],
        'Human Eye and Colourful World': [
            'Myopia', 'Hypermetropia', 'Presbyopia', 'Power of Accommodation', 
            'Dispersion', 'Spectrum', 'Scattering of Light', 'Tyndall Effect'
        ],
        'Structure of Atom': [
            'Quantum Numbers', 'Electron Configuration', 'Bohr Model', 'Orbitals', 
            'Valence Electrons', 'Pauli\'s Exclusion Principle', 'Hund\'s Rule', 'Aufbau Principle'
        ],
        'Classification of Elements - The Periodic Table': [
            'Atomic Radius', 'Electronegativity', 'Ionization Energy', 'Periods', 
            'Groups', 'Valency', 'Mendeleev', 'Modern Periodic Law'
        ],
        'Chemical Bonding': [
            'Ionic Bond', 'Covalent Bond', 'Octet Rule', 'Lewis Dot Structure', 
            'VSEPR Theory', 'Hybridization', 'Single Bond', 'Double Bond'
        ],
        'Electric Current': [
            'Ohm\'s Law', 'Resistance', 'Resistivity', 'Potential Difference', 
            'Series Circuit', 'Parallel Circuit', 'Electric Power', 'Joule\'s Law'
        ],
        'Electromagnetism': [
            'Magnetic Field', 'Electromagnetic Induction', 'Solenoid', 'Faraday\'s Law', 
            'Fleming\'s Left Hand Rule', 'Fleming\'s Right Hand Rule', 'Electric Motor', 'Generator'
        ],
        'Principles of Metallurgy': [
            'Ores', 'Minerals', 'Roasting', 'Calcination', 'Smelting', 'Refining', 'Gangue', 'Froth Floatation'
        ],
        'Carbon and its Compounds': [
            'Catenation', 'Tetravalency', 'Allotropes', 'Hydrocarbons', 'Alkanes', 'Alkenes', 'Functional Groups', 'Saponification'
        ]
    };

    try {
        console.log('Clearing existing keywords for Grade 10 P.S to avoid duplicates...');
        const chapters = await Chapter.find({ grade: 'Grade 10', subject: 'P.S' });
        const chapterIds = chapters.map(c => c._id);
        
        await Keyword.deleteMany({ chapter_id: { $in: chapterIds } });
        console.log('Existing keywords cleared.');

        let totalInserted = 0;

        for (const chapter of chapters) {
            const list = keywordsData[chapter.title];
            if (list) {
                console.log(`Setting keywords for ${chapter.title}...`);
                for (const word of list) {
                    await Keyword.create({
                        chapter_id: chapter._id,
                        word: word,
                        explanation: `A key concept in the "${chapter.title}" lesson.`
                    });
                    totalInserted++;
                }
            }
        }
        
        console.log(`\n✅ Seeding complete! Inserted ${totalInserted} keywords.`);
    } catch (err) {
        console.error(err);
    } finally {
        await mongoose.disconnect();
    }
}

seedKeywords();
