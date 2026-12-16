const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const notFound = require('./middlewares/notFound');
const errorHandler = require("./middlewares/errorHandler");
const authRoutes =  require('./routes/authRoutes');

const app = express();

// Global Middleware goes here 
// Built-in middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
// Routes goes here
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Project Management Platform API is running',
        version: 'v1'
    })
})
app.use('/api/auth', authRoutes);
// Handle unknown routes
app.use(notFound);
// Error handling middleware 
app.use(errorHandler);
module.exports = app;