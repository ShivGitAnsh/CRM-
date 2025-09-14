// server.js
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
require('dotenv').config(); // Loads variables from .env file

const app = express(); // Create an Express application
const port = process.env.PORT || 5000; // Use the port from .env or default to 5000

connectDB(); // Connect to the database

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Allows the server to parse JSON data from requests

app.use('/api/customers', require('./routes/customerRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/segments', require('./routes/segmentRoutes'));
app.use('/api/campaigns', require('./routes/campaignRoutes'));
app.use('/api/delivery-receipt', require('./routes/deliveryReceiptRoutes'));

// Basic test route to see if the server is working
app.get('/', (req, res) => {
  res.json({ message: 'Hello from Xeno Mini CRM Backend!' });
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});