const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();

// Global Middleware goes here 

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

module.exports = app;