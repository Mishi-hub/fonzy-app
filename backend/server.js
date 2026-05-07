const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://fonzyUser:fonzyUser5986@mishi.ncugmyq.mongodb.net/fonzy';
mongoose.connect(MONGODB_URI)
.then(() => console.log('✅ MongoDB connected successfully!'))
.catch(err => console.log('❌ MongoDB connection error:', err));

// User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  coins: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  focusHours: { type: Number, default: 0 },
  tasks: [{
    name: String,
    completed: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
  }]
});

const User = mongoose.model('User', userSchema);

// Register API
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already exists bestie! ✨' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();
    
    const token = jwt.sign({ id: user._id }, 'fonzySecretKey123', { expiresIn: '7d' });
    res.json({ 
      token, 
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email, 
        coins: 0, 
        streak: 0, 
        focusHours: 0,
        tasks: []
      } 
    });
  } catch (err) {
    console.log('❌ Signup error:', err);
    res.status(400).json({ error: err.message });
  }
});

// Login API
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(400).json({ error: 'User not found bestie! Sign up first ✨' });
    }
    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Wrong password bestie! Try again 🤫' });
    }
    
    const token = jwt.sign({ id: user._id }, 'fonzySecretKey123', { expiresIn: '7d' });
    res.json({ 
      token, 
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email, 
        coins: user.coins, 
        streak: user.streak, 
        focusHours: user.focusHours,
        tasks: user.tasks
      } 
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Middleware to verify token
const auth = (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) {
    return res.status(401).json({ error: 'No token bestie! Log in first 🎯' });
  }
  try {
    const decoded = jwt.verify(token, 'fonzySecretKey123');
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token bestie! Log in again ✨' });
  }
};

// Get user data
app.get('/api/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update user data
app.put('/api/me', auth, async (req, res) => {
  try {
    const { coins, streak, focusHours, tasks } = req.body;
    const update = {};
    if (coins !== undefined) update.coins = coins;
    if (streak !== undefined) update.streak = streak;
    if (focusHours !== undefined) update.focusHours = focusHours;
    if (tasks !== undefined) update.tasks = tasks;
    
    const user = await User.findByIdAndUpdate(req.userId, update, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working bestie! ✨' });
});

// Start server - PORT dynamic for deployment
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 FONZY Backend running on http://localhost:${PORT}`);
  console.log('✨ Ready to take your focus game to the next level!');
});