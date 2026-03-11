// ============================================
// VECTORAX HEALTH CARE - Main Server
// ============================================

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/authRoutes');
const chatRoutes = require('./routes/chatRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);

// Serve frontend pages
app.get('/', (req, res) => res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html')));
app.get('/chat', (req, res) => res.sendFile(path.join(__dirname, '..', 'frontend', 'chat.html')));
app.get('/doctors', (req, res) => res.sendFile(path.join(__dirname, '..', 'frontend', 'doctor.html')));
app.get('/appointment', (req, res) => res.sendFile(path.join(__dirname, '..', 'frontend', 'appointment.html')));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, '..', 'frontend', 'login.html')));
app.get('/register', (req, res) => res.sendFile(path.join(__dirname, '..', 'frontend', 'register.html')));
app.get('/dashboard', (req, res) => res.sendFile(path.join(__dirname, '..', 'frontend', 'dashboard.html')));

// Connect to MongoDB & Start Server
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    
    // Seed doctors data
    const seedDoctors = require('./seed/seedDoctors');
    seedDoctors();
    
    app.listen(PORT, () => {
      console.log(`🚀 Vectorax Healthcare server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    console.log('⚠️  Make sure MongoDB is running and MONGODB_URI is correct in .env');
    process.exit(1);
  });
