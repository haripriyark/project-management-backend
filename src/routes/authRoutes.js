const express = require('express');
const { register,
    login,
    refresh,
    logout,
    getCurrentUser
} = require('../controllers/authController');

const router = express.Router();
router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refresh);
router.post('/logout', logout);
router.get('/me', getCurrentUser);

module.exports = router;