const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

// Load environment variables
dotenv.config();

const app = express();

/**
 * --- MIDDLEWARE ---
 */
// Enable CORS for your React frontend (usually port 5173 or 3000)
app.use(cors());

// Parse incoming JSON requests
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

/**
 * --- DATABASE CONNECTION ---
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`🚀 MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};

connectDB();

/**
 * --- ROUTES ---
 */
// Auth Routes (Login/Register)
app.use('/api/users', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Base Route
app.get('/', (req, res) => {
  res.status(200).json({ 
    message: "ElectroHub API is running smoothly",
    version: "1.0.0" 
  });
});

/**
 * --- ERROR HANDLING ---
 */
// 404 Handler
app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
});

// Global Error Middleware
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

/**
 * --- SERVER BOOT ---
 */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
  ⚡️ Server is running!
  📡 Port: ${PORT}
  🛠  Mode: ${process.env.NODE_ENV || 'development'}
  🔗 URL: http://localhost:${PORT}
  `);
});