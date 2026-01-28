const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();
const preorderRoutes = require('./routes/preorder');
const contactRoutes = require('./routes/contact');

// Middleware
app.use(cors({
    origin: '*', // Allow all origins for multi-device access. Hardening is recommended for production.
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api', preorderRoutes);
app.use('/api', contactRoutes);

// Health Check
app.get('/', (req, res) => {
    res.send('EMBLISS Backend is running 💖');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
