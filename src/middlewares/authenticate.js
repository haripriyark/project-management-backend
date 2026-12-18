const { verifyAccessToken } = require("../utils/jwt");
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const User = require('../models/User');

const authenticate = asyncHandler(async (req, res, next) => {
    const authHeader = req.headers?.authorization;
    if (!authHeader) {
        throw new AppError('Unauthorized request', 401);
    }
    const [scheme, token] = authHeader.split(" ")
    if (scheme !== "Bearer" || !token) {
        throw new AppError('Unauthorized request', 401);
    }
    // verify access token
    const payload = verifyAccessToken(token);
    // find user
    const user = await User.findById(payload.userId);
    if (!user) {
        throw new AppError('Unauthorized request', 401);
    }
    if (!user.isActive) {
        throw new AppError('User account has been disabled', 403);
    }
    // attach payload details
    req.user = {
        id: user._id,
        role: user.role,
        permissions: user.permissions
    };
    next();
});
module.exports = authenticate;