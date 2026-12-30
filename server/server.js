const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
// Allow React frontend to communicate with backend
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
    next();
});
const PORT = process.env.PORT || 5000;

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to ShopEase Backend!');
});

// Health Check API
app.get('/api/health', (req, res) => {
    res.json({
        status: 'success',
        message: 'ShopEase API is running!'
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`ShopEase server running on port ${PORT}`);
});