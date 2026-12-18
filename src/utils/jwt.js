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
        refreshTokenVersion: user.refreshTokenVersion
    },
        process.env.JWT_REFRESH_SECRET,
        {
            expiresIn: process.env.JWT_REFRESH_EXPIRES_IN
        });
};
const verifyRefreshToken = (refreshToken) => {
    return jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
}
module.exports = {
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken
};