// ============================================
// Import required modules
// ============================================
const express = require('express');
const path = require('path');

// ============================================
// Initialize Express application
// ============================================
const app = express();
const PORT = 3000;

// ============================================
// Serve static files from public directory
// ============================================
app.use(express.static(path.join(__dirname, 'public')));

// ============================================
// Root route - serves index.html
// ============================================
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ============================================
// Start the server
// ============================================
app.listen(PORT, () => {
    console.log(`Calculator running at http://localhost:${PORT}`);
});
