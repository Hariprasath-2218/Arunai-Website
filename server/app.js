const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const compression = require('compression');

const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

// Route imports
const departmentRoutes = require('./routes/department');
const facultyRoutes = require('./routes/faculty');
const eventRoutes = require('./routes/events');
const galleryRoutes = require('./routes/gallery');
const alumniRoutes = require('./routes/alumni');
const authRoutes = require('./routes/auth');

// Load env vars
require('dotenv').config();

// Connect to database
connectDB();

const app = express();

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 mins
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Enable CORS
// app.use(cors({
//   origin: process.env.NODE_ENV === 'production' 
//      ? ['https://yourdomain.com', 'https://admin.yourdomain.com']
//      : ['http://localhost:3000', 'http://localhost:3001'],
//   credentials: true
// }));
app.use(cors());

// Body parser middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Compression middleware
app.use(compression());

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Static folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Mount routers
app.use('/api/departments', departmentRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/alumni', alumniRoutes);
app.use('/api/auth', authRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Error handler
app.use(errorHandler);

// Handle 404 - FIXED: Use named parameter instead of wildcard
// app.use('/:path*', (req, res) => {
//   res.status(404).json({
//     success: false,
//     message: 'Route not found'
//   });
// });

// Alternative approach for 404 (even safer)
// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: 'Route not found'
//   });
// });
app.listen(5000, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port 5000`);
});