require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const Chapter = require('./models/Chapter');
const Keyword = require('./models/Keyword');
const Admission = require('./models/Admission');
const Attendance = require('./models/Attendance');
const User = require('./models/User');
const Timetable = require('./models/Timetable');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

const authenticate = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Access denied: No token provided' });
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ error: 'Invalid token' });
    }
};

const authorizeAdmin = (req, res, next) => {
    if (!req.user || req.user.role !== 'Admin') {
        return res.status(403).json({ error: 'Access denied: Admin only' });
    }
    next();
};

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB database'))
  .catch(err => {
    console.error('❌ Failed to connect to MongoDB:', err.message);
    console.error('Make sure MongoDB is running locally (e.g., mongod)');
  });

// ==========================================
// CHAPTERS API
// ==========================================

// GET chapters for a specific grade and subject
app.get('/api/chapters/:grade/:subject', async (req, res) => {
    try {
        const { grade, subject } = req.params;
        const chapters = await Chapter.find({ grade, subject }).sort({ chapter_index: 1 });
        res.json(chapters);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error fetching chapters' });
    }
});

// POST a new chapter
app.post('/api/chapters/:grade/:subject', async (req, res) => {
    try {
        const { grade, subject } = req.params;
        const { title, page = 1 } = req.body;
        
        // Get the current max index
        const lastChapter = await Chapter.findOne({ grade, subject }).sort({ chapter_index: -1 });
        const nextIdx = (lastChapter ? lastChapter.chapter_index : -1) + 1;

        const newChapter = await Chapter.create({
            grade,
            subject,
            title,
            pdf_page: page,
            chapter_index: nextIdx
        });
        
        res.status(201).json(newChapter);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error creating chapter' });
    }
});

// PUT (update) a chapter
app.put('/api/chapters/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, page, content } = req.body;
        
        const updates = {};
        if (title !== undefined) updates.title = title;
        if (page !== undefined) updates.pdf_page = page;
        if (content !== undefined) updates.content = content;
        
        if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'No fields to update' });
        
        const updatedChapter = await Chapter.findByIdAndUpdate(id, updates, { new: true });
        
        res.json(updatedChapter);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error updating chapter' });
    }
});

// DELETE a chapter
app.delete('/api/chapters/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await Chapter.findByIdAndDelete(id);
        
        // Also delete associated keywords
        await Keyword.deleteMany({ chapter_id: id });
        
        res.json({ message: 'Chapter deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error deleting chapter' });
    }
});


// ==========================================
// KEYWORDS API
// ==========================================

// GET keywords for a specific chapter
app.get('/api/keywords/:chapterId', async (req, res) => {
    try {
        const { chapterId } = req.params;
        console.log(`\n🔍 [API] FETCH KEYWORDS REQUEST for chapterId: "${chapterId}"`);
        const keywords = await Keyword.find({ chapter_id: chapterId }).sort({ _id: 1 });
        console.log(`   [API] Found ${keywords.length} keywords in DB.`);
        res.json(keywords);
    } catch (err) {
        console.error('   [API] Error:', err);
        res.status(500).json({ error: 'Server error fetching keywords' });
    }
});

// POST a new keyword
app.post('/api/keywords/:chapterId', async (req, res) => {
    try {
        const { chapterId } = req.params;
        const { word, explanation = '' } = req.body;
        
        const newKeyword = await Keyword.create({
            chapter_id: chapterId,
            word,
            explanation
        });
        
        res.status(201).json(newKeyword);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error creating keyword' });
    }
});

// PUT (update) a keyword explanation
app.put('/api/keywords/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { word, explanation } = req.body;
        
        const updates = {};
        if (word !== undefined) updates.word = word;
        if (explanation !== undefined) updates.explanation = explanation;
        
        if (Object.keys(updates).length > 0) {
            const updatedKeyword = await Keyword.findByIdAndUpdate(id, updates, { new: true });
            res.json(updatedKeyword);
        } else {
             const keyword = await Keyword.findById(id);
             res.json(keyword);
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error updating keyword' });
    }
});

// DELETE a keyword
app.delete('/api/keywords/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await Keyword.findByIdAndDelete(id);
        res.json({ message: 'Keyword deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error deleting keyword' });
    }
});

// ==========================================
// ADMISSIONS API
// ==========================================

// POST a new admission
app.post('/api/admissions', async (req, res) => {
    try {
        const admission = await Admission.create(req.body);
        res.status(201).json(admission);
    } catch (err) {
        console.error('❌ Error creating admission:', err);
        res.status(500).json({ error: 'Server error creating admission application' });
    }
});

// ==========================================
// ATTENDANCE API
// ==========================================

// GET attendance
app.get('/api/attendance', async (req, res) => {
    try {
        const { date, type, grade } = req.query;
        if (!date || !type) return res.status(400).json({ error: 'Date and type are required' });

        const start = new Date(date);
        start.setHours(0, 0, 0, 0);
        const end = new Date(date);
        end.setHours(23, 59, 59, 999);

        const query = { date: { $gte: start, $lte: end }, type };
        if (grade) query.grade = grade;

        const record = await Attendance.findOne(query);
        res.json(record);
    } catch (err) {
        console.error('❌ Error fetching attendance:', err);
        res.status(500).json({ error: 'Server error fetching attendance' });
    }
});

// POST or UPDATE attendance
app.post('/api/attendance', async (req, res) => {
    try {
        const { date, type, grade, records } = req.body;
        if (!date || !type || !records) return res.status(400).json({ error: 'Date, type and records are required' });

        const start = new Date(date);
        start.setHours(0, 0, 0, 0);
        const end = new Date(date);
        end.setHours(23, 59, 59, 999);

        const query = { date: { $gte: start, $lte: end }, type };
        if (grade) query.grade = grade;

        const updated = await Attendance.findOneAndUpdate(
            query,
            { date: new Date(date), type, grade, records },
            { upsert: true, new: true }
        );

        res.status(201).json(updated);
    } catch (err) {
        console.error('❌ Error saving attendance:', err);
        res.status(500).json({ error: 'Server error saving attendance' });
    }
});
// ==========================================
// AUTH API
// ==========================================

// Register Route (For Creating Initial Admins/Users)
// Register Route (For Creating Initial Admins/Users) - PROTECTED
app.post('/api/auth/register', authenticate, authorizeAdmin, async (req, res) => {
    try {
        const { username, password, role } = req.body;
        if (!username || !password) return res.status(400).json({ error: 'Username and password are required' });

        const exists = await User.findOne({ username });
        if (exists) return res.status(400).json({ error: 'Username already taken' });

        const newUser = await User.create({ username, password, role });
        res.status(201).json({ 
            message: 'User created successfully', 
            user: { username: newUser.username, role: newUser.role } 
        });
    } catch (err) {
        console.error('❌ Error registering user:', err);
        res.status(500).json({ error: 'Server error creating user' });
    }
});

// GET all users - Admin only
app.get('/api/auth/users', authenticate, authorizeAdmin, async (req, res) => {
    try {
        const users = await User.find({}, '-password');
        res.json(users);
    } catch (err) {
        console.error('❌ Error fetching users:', err);
        res.status(500).json({ error: 'Server error fetching users' });
    }
});

// DELETE user - Admin only
app.delete('/api/auth/users/:id', authenticate, authorizeAdmin, async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: 'User deleted successfully' });
    } catch (err) {
        console.error('❌ Error deleting user:', err);
        res.status(500).json({ error: 'Server error deleting user' });
    }
});

// PUT update user - Admin only
app.put('/api/auth/users/:id', authenticate, authorizeAdmin, async (req, res) => {
    try {
        const { username, password, role } = req.body;
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ error: 'User not found' });

        if (username) user.username = username;
        if (role) user.role = role;
        if (password) user.password = password; // Pre-save hook will hash this!

        await user.save();
        res.json({ message: 'User updated successfully' });
    } catch (err) {
        console.error('❌ Error updating user:', err);
        res.status(500).json({ error: 'Server error updating user' });
    }
});

// Login Route
app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) return res.status(400).json({ error: 'Username and password are required' });

        const user = await User.findOne({ username: new RegExp(`^${username}$`, 'i') });
        if (!user) return res.status(401).json({ error: '❌ User account not found on Database' });

        const isMatch = await user.comparePassword(password);
        if (!isMatch) return res.status(401).json({ error: '❌ Incorrect Password for this account' });

        // Generate Token
        const token = jwt.sign(
            { id: user._id, role: user.role, username: user.username }, 
            JWT_SECRET, 
            { expiresIn: '1d' }
        );

        res.json({ token, role: user.role, username: user.username });
    } catch (err) {
        console.error('❌ Error logging in:', err);
        res.status(500).json({ error: 'Server error logging in' });
    }
});

// ==========================================
// TIMETABLE API
// ==========================================

// GET Timetable for Grade
app.get('/api/timetable/:grade', async (req, res) => {
    try {
        const { grade } = req.params;
        const tt = await Timetable.findOne({ grade });
        if (tt) return res.json(tt.schedule);
        res.json([]); // Empty fallback
    } catch (err) {
        console.error('❌ Error fetching timetable:', err);
        res.status(500).json({ error: 'Server error fetching timetable' });
    }
});

// PUT upsert Timetable - Admin only
app.put('/api/timetable/:grade', authenticate, authorizeAdmin, async (req, res) => {
    try {
        const { grade } = req.params;
        const { schedule } = req.body; // Array of {subject, teacher}

        const updated = await Timetable.findOneAndUpdate(
            { grade },
            { grade, schedule },
            { upsert: true, new: true }
        );

        res.json({ message: '✅ Timetable saved successfully', data: updated });
    } catch (err) {
        console.error('❌ Error saving timetable:', err);
        res.status(500).json({ error: 'Server error saving timetable' });
    }
});
// Start server

    console.log('\n--- REGISTERED ROUTES ---');
    app._router.stack.forEach(r => {
        if (r.route) {
            console.log(Object.keys(r.route.methods).join(',').toUpperCase() + ' ' + r.route.path);
        }
    });
    console.log('-------------------------\n');
    app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
});

