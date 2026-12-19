const express = require('express');
const authenticate = require('../middlewares/authenticate');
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
router.post('/logout', authenticate, logout);
router.get('/me', authenticate, getCurrentUser);

module.exports = router;