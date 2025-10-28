const express = require('express');
const cors = require('cors');

// Use the port from the environment, or 5000 as a default
const PORT = process.env.PORT || 5000;
const app = express();

// Set up CORS
// In a real production build, you'd restrict this to your domain.
app.use(cors()); 
app.use(express.json());

// --- API Routes ---

// Health check route for the load balancer
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'UP' });
});

// Main data route
app.get('/api/data', (req, res) => {
  res.json([
    { id: 1, name: 'Data from Backend Instance 1' },
    { id: 2, name: 'This is sample data' }
  ]);
});

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});