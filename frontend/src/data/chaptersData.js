// Telangana State (SCERT) Board Syllabus Chapter Data
// Complete, unabridged list including all A/B/C readings, poems, and sub-units.

const CHAPTERS = {
    // ─── TELUGU ───────────────────────────
    Telugu: {
        Kindergarten: ['నా పేరు', 'రంగులు', 'అంకెలు', 'జంతువులు', 'పళ్ళు', 'కూరగాయలు', 'ఆటలు'],
        'Grade 1': ['తబల', 'కంజర', 'ఆట', 'ఉడతా.. ఉడతా.. హుత్', 'బతుకమ్మ పేర్చుదాం', 'చిరునవ్వు', 'పడవ', 'చందమామ రావే', 'బంతి', 'వాన', 'చల్ చల్ గుర్రం', 'కిటకిట తలుపులు'],
        'Grade 2': ['వాన దేవుడా!', 'బాలల చిత్రం', 'కొంటె కోతి', 'మ్యావ్.. మ్యావ్', 'కోతి – రాముడు', 'సబ్బు బిళ్ల', 'చిలకల్లారా.. చిలకల్లారా..', 'బొమ్మ గుర్రం', 'పూదోట', 'ఏమి ఫలం', 'కాకి – కుండ'],
        'Grade 3': ['వాన దేవుడా', 'బాలల దినోత్సవం', 'అమ్మ', 'చేనులో', 'మనసుంటే మార్గముంటుంది', 'లేలే.. లేలే..', 'చెట్టు', 'గుడి', 'పండుగలు', 'సెలవల్లో'],
        'Grade 4': ['తెలంగాణ వైభవం', 'పరమానందయ్య శిష్యులు', 'గంగిరెద్దు', 'దేశమును ప్రేమించుమన్నా', 'గోపి డప్పు', 'సుమతీ శతకం', 'పోతన బాల్యం', 'ఎలుక విందు', 'బొమ్మ గుఱ్ఱం'],
        'Grade 5': ['మన జెండా', 'యాదగిరి గుట్ట', 'చిన్నారి కల', 'నీతి పద్యాలు', 'తొలిపండుగ', 'పద్య రత్నాలు', 'అడవి తల్లి', 'ఇతరుల కోసం', 'ఆశ'],
        'Grade 6': ['అభినందన', 'స్నేహబంధం', 'వర్షం', 'లేఖ', 'శతక సుధ', 'పోతన బాల్యం', 'ఉడుత సాయం', 'చెరువు', 'చీమల బారు', 'పల్లెటూరి పిల్లగాడ', 'కాపాడుకుందాం'],
        'Grade 7': ['చదువు', 'నాయనమ్మ', 'శతక స్రవంతి', 'అమ్మ జ్ఞాపకాలు', 'పల్లె అందాలు', 'ప్రేరణ', 'శిల్పి', 'గ్రామాల్లో వేడుకలు - క్రీడావినోదాలు', 'ఏకునాథం సబ్నవీసు', 'స్త్రీ లు పొంగిన జీవగడ్డ'],
        'Grade 8': ['త్యాగనిరతి', 'సముద్ర ప్రయాణం', 'బండారి బసవన్న', 'అసామాన్యులు', 'శతక సుధ', 'తెలుగు జానపద గేయాలు', 'ముంజేతి కంకణం', 'చిన్నప్పుడే', 'వృద్ధాశ్రమం', 'సింగరేణి', 'కాకతీయులు'],
        'Grade 9': ['ధర్మజుని వాక్చాతుర్యం', 'నేనెరిగిన బూర్గుల', 'వలస కూలీ', 'రంగాచార్యతో ముఖాముఖి', 'శతక మధురిమ', 'తీర్పు', 'చెలిమి', 'ఉద్యమ స్ఫూర్తి', 'కోరస్', 'వాగ్భూషణం', 'పల్లెసీమ', 'మహాభారతం (ఉపవాచకం)'],
        'Grade 10': ['దానశీలము', 'ఎవరి భాష వాళ్ళకు వినసొంపు', 'వీర తెలంగాణ', 'కొత్తబాట', 'నగర గీతం', 'భాగ్యోదయం', 'శతక మధురిమ', 'లక్ష్య సిద్ధి', 'గోలకొండ పట్టణము', 'భిక్ష', 'రామాయణం (ఉపవాచకం)'],
    },

    // ─── HINDI ──────────────────────
    Hindi: {
        Kindergarten: ['अक्षर ज्ञान', 'कविताएँ', 'रंग और आकार', 'गिनती 1-10', 'मेरा परिवार'],
        'Grade 1': ['वर्णमाला', 'अमात्रिक शब्द', 'आ की मात्रा', 'इ और ई की मात्रा', 'उ और ऊ की मात्रा', 'चित्र कथा'],
        'Grade 2': ['मात्राओं का ज्ञान', 'संयुक्त अक्षर', 'मेरा गाँव', 'पालतू जानवर', 'दिनों के नाम', 'महीनों के नाम'],
        'Grade 3': ['पेड़ की महिमा', 'शेर और चूहा', 'ईमानदारी', 'त्यौहार', 'राष्ट्रीय ध्वज', 'कहानियाँ'],
        'Grade 4': ['बहादुर बच्चे', 'नदी की सैर', 'हमारा विद्यालय', 'वीरों की गाथा', 'प्रकृति की सुंदरता', 'निबंध'],
        'Grade 5': ['स्वाध्याय', 'भारत की शान', 'खेल-कूद', 'विज्ञान का चमत्कार', 'कबीर के दोहे', 'एकता में बल'],
        'Grade 6': ['आम ले लो आम', 'हमारा गाँव', 'रेलवे स्टेशन', 'बाज़ार', 'मेरा परिवार', 'चूहा और बिल्ली', 'चंदा मामा', 'मेला', 'दादी माँ का परिवार', 'पैसे का पेड़'],
        'Grade 7': ['मन करता है', 'सच्चा दोस्त', 'हिंदी दिवस', 'देशवासी', 'गुब्बारे पर चीता', 'मेला', 'साहसी सुनीता', 'दादी माँ का परिवार', 'स्वराज्य की नींव'],
        'Grade 8': ['हम होंगे कामयाब', 'राजा बदल गया', 'प्यारा गाँव', 'कौन?', 'धरती के सवाल, अंतरिक्ष के जवाब', 'दिल्ली से पत्र', 'त्योहारों का देश', 'सुभद्रा कुमारी चौहान'],
        'Grade 9': ['जिस देश में गंगा बहती है', 'गाने वाली चिड़िया', 'बदले अपनी सोच', 'प्रकृति की सीख', 'फुटबॉल', 'बेटी के नाम पत्र', 'मेरा जीवन', 'न्याय मंत्री', 'रमज़ान', 'अमर शहीद', 'अनोखा उपाय'],
        'Grade 10': ['बरसते बादल', 'ईदगाह', 'हम भारतवासी', 'कण-कण का अधिकारी', 'लोकगीत', 'अंतर्राष्ट्रीय स्तर पर हिंदी', 'भक्ति पद', 'स्वराज की नींव', 'दक्षिणी गंगा गोदावरी', 'नीति दोहे', 'जल ही जीवन है', 'धरती के सवाल, अंतरिक्ष के जवाब'],
    },

    // ─── ENGLISH ────────────────────
    English: {
        Kindergarten: ['Letters A-Z', 'Rhymes', 'My Body', 'Colours and Shapes', 'Animals', 'Actions'],
        'Grade 1': ['Ammu and Her Family', 'Ammu and Her Friends', 'Ammu Goes to School', 'Ammu and the Animals', 'Ammu’s Garden'],
        'Grade 2': ['The Magic Pencil', 'Grandpa’s Specs', 'The Four Friends', 'A Trip to the Zoo', 'The Talking Cave', 'The Rainbow'],
        'Grade 3': ['Talking Train', 'The Clever Tenali Ramakrishna', 'The Little Boy and the Old Man', 'Puppy and I', 'The King and the Tree'],
        'Grade 4': ['The Three Butterflies', 'The Ant and the Dove', 'Ekalavya', 'The Miller, His Son and Their Donkey', 'Hole in the Fence'],
        'Grade 5': ['Let’s Be Friends', 'The Monkeys and the Bell', 'The Boy Who Cried Wolf', 'The Selfish Giant', 'A Trip to the Moon'],
        'Grade 6': ['Peace and Harmony', 'I Want Peace', 'Grand Contest in the Forest', 'Telangana, The Pride of the People', 'In the Bazaars of Hyderabad', 'Bammera Pothana', 'What Can a Little Birdie Do?', 'The Snake Catcher', 'The Magic Potion', 'An Adventure', 'The Naughty Boy', 'Swamy and the Magic Beans', 'Plant a Tree', 'If a Tree Could Talk', 'Children, Speak Up!', 'A Lesson for All', 'Hide and Seek', 'P.T. Usha, the Golden Girl'],
        'Grade 7': ['Town Mouse and Country Mouse', 'The Town Child and the Country Child', 'The New Blue Dress', 'C.V. Raman, the Pride of India', 'It\'s Change...', 'Susruta, an Ancient Plastic Surgeon', 'Puru, the Brave', 'Home They Brought Her Warrior Dead', 'The Magic of Silk', 'Tenali Paints a Horse', 'Dear Mum', 'The Emperor\'s New Clothes', 'A Trip to Andaman', 'My Trip to the Moon', 'Sindbad, the Sailor', 'A Hero', 'My Nasty Adventure', 'Learn How to Climb Trees'],
        'Grade 8': ['The Tattered Blanket', 'My Mother', 'A Letter to a Friend', 'Oliver Asks for More', 'The Cry of Children', 'Reaching the Unreached', 'The Selfish Giant - Part I', 'The Selfish Giant - Part II', 'The Garden Within', 'The Story of Ikat', 'The Earthen Goblet', 'Maestro with a Mission', 'Bones, Bones, and Bones!', 'Bonsai Life - Part I', 'Bonsai Life - Part II', 'I Can Take Care of Myself', 'The Dead Rat', 'The Computer\'s Complaint', 'The King with a Tree', 'Health is Wealth', 'Aeroplanes', 'The Man Who Planted Trees'],
        'Grade 9': ['The Snake and the Mirror', 'The Duck and the Kangaroo', 'Little Bobby', 'True Height', 'What Is a Player?', 'V.V.S. Laxman, Very Very Special', 'Swami Is Expelled from School', 'Not Just a Teacher, but a Friend', 'Homework', 'What Is Man Without the Beasts?', 'The River', 'Can\'t Climb Trees Any More', 'A Havoc of Flood', 'Grabbing Everything on the Land', 'The Ham Radio', 'A Long Walk to Freedom', 'Freedom', 'An Icon of Civil Rights', 'The Trial', 'Antimatter', 'The Accidental Tourist', 'Father Returning Home', 'Kathmandu'],
        'Grade 10': ['Attitude is Altitude', 'Every Success Story Is Also a Story of Great Failures', 'I Will Do It', 'The Dear Departed - Part I', 'The Dear Departed - Part II', 'The Brave Potter', 'The Journey', 'Another Woman', 'The Never-Never Nest', 'Rendezvous with Ray', 'Maya Bazaar', 'A Tribute', 'The Storeyed House - Part I', 'The Storeyed House - Part II', 'Abandoned', 'Environment', 'Or Will the Dreamer Wake?', 'A Tale of Three Villages', 'My Childhood', 'A Plea for India', 'Unity in Diversity in India', 'Jamaican Fragment', 'Once upon a Time', 'What Is My Name?'],
    },

    // ─── EVS (పరిసరాల విజ్ఞానం) ─────
    EVS: {
        'Grade 1': ['My Body', 'My Family', 'Food We Eat', 'Water', 'Clothes We Wear', 'Our Houses', 'Plants Around Us'],
        'Grade 2': ['Our Neighbourhood', 'Festivals and Fairs', 'Travel and Transport', 'Animals Around Us', 'Safety First', 'The Sky'],
        'Grade 3': ['Family', 'Play and Rules', 'Animals Around Us', 'Water - Our Need', 'Food - Health', 'Shelter - Clothing', 'Types of Houses'],
        'Grade 4': ['Changing Family', 'Different Games and Rules', 'Different Types of Animals', 'Water in Our Life', 'Food and Health', 'Agriculture - Crops'],
        'Grade 5': ['Animals - Our Life', 'Agriculture - Crops', 'Let\'s plant trees', 'Nutritious Food', 'Our Body - Health and Cleanliness', 'Our Earth - Earth\'s movements', 'Historical places - Golconda fort', 'Energy - Importance', 'India - Our Country', 'Indian Constitution'],
    },

    // ─── MATHS ───────────────────────
    Maths: {
        Kindergarten: ['Pre-math Concepts', 'Numbers 1-20', 'Shapes', 'Counting', 'Comparisons'],
        'Grade 1': ['Readiness', 'Numbers 1 to 9', 'Addition', 'Subtraction', 'Numbers 10 to 20', 'Numbers 21 to 99', 'Money', 'Time', 'Measurement'],
        'Grade 2': ['Let us Revise', 'Numbers up to 100', 'Addition', 'Subtraction', 'Multiplication', 'Division', 'Measurement', 'Time', 'Money'],
        'Grade 3': ['Shapes and Spatial Understanding', 'Numbers', 'Addition', 'Subtraction', 'Multiplication', 'Division', 'Measurement', 'Time', 'Data Handling'],
        'Grade 4': ['Many Objects - Different Shapes', 'Numbers', 'Addition', 'Subtraction', 'Multiplication', 'Division', 'Fractions', 'Measurement'],
        'Grade 5': ['Bigger Numbers', 'Addition and Subtraction', 'Multiplication and Division', 'Fractions', 'Geometry', 'Measurement', 'Data Handling'],
        'Grade 6': ['Knowing Our Numbers', 'Whole Numbers', 'Playing with Numbers', 'Basic Geometrical Ideas', 'Fractions', 'Decimals', 'Algebra', 'Integers'],
        'Grade 7': ['Integers', 'Fractions, Decimals and Rational Numbers', 'Simple Equations', 'Lines and Angles', 'Triangle and Its Properties', 'Ratio - Applications', 'Data Handling'],
        'Grade 8': ['Rational Numbers', 'Linear Equations in One Variable', 'Construction of Quadrilaterals', 'Exponents and Powers', 'Comparing Quantities using Proportion', 'Square Roots and Cube Roots', 'Frequency Distribution Tables and Graphs', 'Mensuration', 'Surface Areas and Volumes'],
        'Grade 9': ['Real Numbers', 'Polynomials and Factorisation', 'The Elements of Geometry', 'Lines and Angles', 'Co-Ordinate Geometry', 'Linear Equations in Two Variables', 'Triangles', 'Quadrilaterals', 'Statistics', 'Surface Areas and Volumes', 'Probability'],
        'Grade 10': ['Real Numbers', 'Sets', 'Polynomials', 'Pair of Linear Equations in Two Variables', 'Quadratic Equations', 'Progressions', 'Coordinate Geometry', 'Similar Triangles', 'Tangents and Secants to a Circle', 'Mensuration', 'Trigonometry', 'Applications of Trigonometry', 'Probability', 'Statistics'],
    },

    // ─── N.S (Biology) ───────────────
    'N.S': {
        'Grade 8': ['What is Science?', 'Cell - The Basic Unit of Life', 'Story of Microorganisms', 'Reproduction in Animals', 'The Age of Adolescence', 'Biodiversity and its Conservation', 'Different Ecosystems', 'Production of Food from Plants', 'Production of Food from Animals', 'Not for Drinking - Not for Breathing'],
        'Grade 9': ['Cell its Structure and Functions', 'Plant Tissues', 'Animal Tissues', 'Plasma Membrane', 'Diversity in Living Organisms', 'Sense Organs', 'Animal Behaviour', 'Challenges in Improving Agricultural Products', 'Adaptations in Different Ecosystems', 'Soil Pollution', 'BioGeochemical Cycles'],
        'Grade 10': ['Nutrition - Food Supplying System', 'Respiration - The Energy Releasing System', 'Transportation - The Circulatory System', 'Excretion - The Wastage Disposing System', 'Coordination - The Linking System', 'Reproduction - The Generating System', 'Coordination in Life Processes', 'Heredity - From Parent to Progeny', 'Our Environment - Our Concern', 'Natural Resources'],
    },

    // ─── P.S (Physics & Chemistry) ────
    'P.S': {
        'Grade 8': ['Force', 'Friction', 'Synthetic Fibres and Plastics', 'Metals and Non-Metals', 'Sound', 'Reflection of Light by Plane Surfaces', 'Coal and Petroleum', 'Combustion, Fuels and Flame', 'Electrical Conductivity of Liquids', 'Some Natural Phenomena', 'Stars and the Solar System', 'Graphs of Motion'],
        'Grade 9': ['Matter Around Us', 'Motion', 'Laws of Motion', 'Refraction of Light at Plane Surfaces', 'Gravitation', 'Is Matter Pure?', 'Atoms and Molecules', 'What is Inside the Atom?', 'Floating Bodies', 'Work and Energy', 'Sound'],
        'Grade 10': ['Reflection of Light at Curved Surfaces', 'Chemical Equations', 'Acids, Bases and Salts', 'Refraction of Light at Curved Surfaces', 'Human Eye and Colourful World', 'Structure of Atom', 'Classification of Elements - The Periodic Table', 'Chemical Bonding', 'Electric Current', 'Electromagnetism', 'Principles of Metallurgy', 'Carbon and its Compounds'],
    },

    // ─── SCIENCE (General Science) ────
    Science: {
        'Grade 6': ['Our Food', 'Playing with Magnets', 'Rain: Where Does It Come From?', 'What Do Animals Eat?', 'Materials and Things', 'Habitat', 'Separation of Substances', 'Fibre to Fabric', 'Plants: Parts and Functions', 'Changes Around Us', 'Water in Our Life', 'Simple Electric Circuits', 'Learning How to Measure', 'Movements in Animals', 'Light, Shadows and Images'],
        'Grade 7': ['Food Components', 'Acids and Bases', 'Animal Fibre', 'Motion and Time', 'Temperature and Its Measurement', 'Weather and Climate', 'Electricity', 'Air, Winds and Cyclones', 'Reflection of Light', 'Nutrition in Plants', 'Respiration in Organisms', 'Reproduction in Plants', 'Seed Dispersal', 'Water', 'Soil', 'Forest: Our Life'],
    },

    // ─── SOCIAL ───────────────────────
    Social: {
        'Grade 6': ['Reading and Making Maps', 'Globe - A Model of the Earth', 'Landforms - Penamakuru', 'Agriculture and Seasons', 'From Gathering Food to Growing Food - The Earliest People', 'Early Civilizations', 'Emergence of Kingdoms and Republics', 'First Empires', 'Government', 'Local Self Government'],
        'Grade 7': ['Reading Maps of Different Kinds', 'Rain and Rivers', 'Tanks and Ground Water', 'Oceans and Fishing', 'Europe', 'Africa', 'Handicrafts and Handlooms', 'Industrial Revolution', 'Production in a Factory - A Paper Mill', 'Importance of Transport System', 'The Kakatiyas - Emergence of a Regional Kingdom', 'The Kings of Vijayanagara', 'Mughal Empire', 'Establishment of British Empire in India', 'Making of Laws in the State Assembly', 'Implementation of Laws in the District'],
        'Grade 8': ['Reading and Analysis of Maps', 'Energy from the Sun', 'Earth Movements and Seasons', 'The Polar Regions', 'Forests: Using and Protecting Them', 'Minerals and Mining', 'Money and Banking', 'Impact of Technology on Livelihoods', 'Public Health and the Government', 'Landlords and Tenants under the British and the Nizam', 'National Movement - The Early Phase 1885-1919', 'National Movement - The Last Phase 1919-1947', 'Freedom Movement in Hyderabad State', 'The Indian Constitution', 'Parliament and Central Government', 'Law and Justice - A Case Study', 'Abolition of Zamindari System', 'Understanding Poverty', 'Rights Approach to Development', 'Social and Religious Reform Movements', 'Understanding Secularism', 'Performing Arts and Artistes in Modern Times', 'Film and Print Media', 'Sports: Nationalism and Commerce', 'Disaster Management'],
        'Grade 9': ['Our Earth', 'The Natural Realms of the Earth', 'Hydrosphere', 'Atmosphere', 'Biosphere', 'Agriculture in India', 'Industries in India', 'Service Activities in India', 'Credit in the Financial System', 'Prices and Cost of Living', 'The Government Budget and Taxation', 'Democratic and Nationalist Revolutions', 'Industrialisation and Social Change', 'Social Protest Movements', 'Colonialism in Latin America, Asia and Africa', 'Impact of Colonialism in India', 'Expansion of Democracy', 'Democracy: An Evolving Idea', 'Human Rights and Fundamental Rights', 'Women Protection Acts', 'Disaster Management', 'Traffic Education'],
        'Grade 10': ['India: Relief Features', 'Ideas of Development', 'Production and Employment', 'Climate of India', 'Indian Rivers and Water Resources', 'The Population', 'Settlements - Migrations', 'Rampur: A Village Economy', 'Globalisation', 'Food Security', 'Sustainable Development with Equity', 'The World Between Wars 1900-1950: Part - I', 'The World Between Wars 1900-1950: Part - II', 'National Liberation Movements in the Colonies', 'National Movement in India–Partition & Independence: 1939-1947', 'The Making of Independent India’s Constitution', 'Election Process in India', 'Independent India (The First 30 years - 1947-77)', 'Emerging Political Trends 1977 to 2000', 'Post-War World and India', 'Social Movements in Our Times', 'The Movement for the Formation of Telangana State'],
    },
}

export function getChapters(grade, subject) {
    const subjectData = CHAPTERS[subject]
    if (!subjectData) return []
    const list = subjectData[grade] || []
    return list.map((title, idx) => ({
        id: `ch-${Date.now()}-${idx}`,
        title: title, 
        page: (idx * 15) + 10 
    }))
}

export default CHAPTERS
