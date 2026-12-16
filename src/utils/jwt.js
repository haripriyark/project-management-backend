const jwt = require('jsonwebtoken');
const { token } = require('morgan');

const generateAccessToken = (user) => {
    return jwt.sign({
        userId: user._id,
        role: user.role
    },
        process.env.JWT_ACCESS_SECRET,
        {
            expiresIn: process.env.JWT_ACCESS_EXPIRES_IN
        });
};
const generateRefreshToken = (user) => {
    return jwt.sign({
        userId: user._id,
        role: user.role
    },
        process.env.JWT_REFRESH_SECRET,
        {
            expiresIn: process.env.JWT_REFRESH_EXPIRES_IN
        });
};
module.exports = {
    generateAccessToken,
    generateRefreshToken
};