const asyncHandler = require("../utils/asyncHandler");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const { generateAccessToken, generateRefreshToken,
    verifyRefreshToken
} = require("../utils/jwt");
const isValidEmail = require("../utils/validateEmail");
const buildUserResponse = require("../utils/buildUserResponse");

const register = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;
    const trimmedName = name?.trim();
    const normalizedEmail = email?.trim()?.toLowerCase();
    const trimmedPassword = password?.trim();
    if (!trimmedName || !normalizedEmail || !trimmedPassword) {
        throw new AppError("Name, email and password are required", 400);
    }
    // check duplicate email
    const userExists = await User.findOne({ email: normalizedEmail });
    if (userExists) {
        throw new AppError('User alreay exists', 409);
    }
    // Create User
    const user = await User.create({ name: trimmedName, email: normalizedEmail, password: trimmedPassword });
    // generate tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    res.status(201).json({
        success: true,
        message: `${normalizedEmail} registered successfully`,
        data: {
            user: buildUserResponse(user),
            accessToken,
            refreshToken
        }
    })
})
const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const normalizedEmail = email?.trim()?.toLowerCase();
    const trimmedPassword = password?.trim();
    if (!normalizedEmail || !trimmedPassword) {
        throw new AppError('Invalid login details', 400);
    }
    if (!isValidEmail(normalizedEmail)) {
        throw new AppError("Please provide a valid email address", 400);
    }
    // verify user and password
    const user = await User.findOne({ email: normalizedEmail }).select('+password');
    if (!user) {
        throw new AppError('Invalid email or password', 401);
    }
    const isMatch = await user.comparePassword(trimmedPassword);
    if (!isMatch) {
        throw new AppError('Invalid email or password', 401);
    }
    if (!user.isActive) {
        throw new AppError('User account has been disabled', 403);
    }
    user.lastLoginAt = new Date();
    await user.save();
    // generate tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    res.status(200).json({
        success: true,
        message: 'User logged in successfully',
        data: {
            user: buildUserResponse(user),
            accessToken,
            refreshToken
        }
    });
})
const refresh = asyncHandler(async (req, res) => {
    const { refreshToken } = req.body;
    if (!refreshToken) {
        throw new AppError('Token not found', 401);
    }
    // verify token
    const payload = verifyRefreshToken(refreshToken);
    // find user
    const user = await User.findById(payload.userId);
    if (!user) {
        throw new AppError('Invalid refresh Token', 401);
    }
    if (!user.isActive) {
        throw new AppError('User account has been disabled', 403);
    }
    // verify refreshToken version
    if (user.refreshTokenVersion !== payload.refreshTokenVersion) {
        throw new AppError('Session is no longer valid. Please log-in again', 401);
    }
    // generate tokens
    const accessToken = generateAccessToken(user);
    const newRefreshToken = generateRefreshToken(user);
    res.status(200).json({
        success: true,
        message: 'Token refreshed successfully',
        data: {
            user: buildUserResponse(user),
            accessToken,
            refreshToken: newRefreshToken
        }
    })
})
const logout = asyncHandler(async (req, res) => {
    const { id } = req.user;
    const user = await User.findById(id);
    if (!user) {
        throw new AppError('User not found', 404);
    }
    if (!user.isActive) {
        throw new AppError('User account has been disabled', 403);
    }
    // invalidate refresh token
    user.refreshTokenVersion += 1;
    await user.save();
    res.status(200).json({
        success: true,
        message: 'User logged out successfully'
    });
})
const getCurrentUser = asyncHandler(async (req, res) => {
    const { id } = req.user;
    const user = await User.findById(id);
    if (!user) {
        throw new AppError('User not found', 404);
    }
    if (!user.isActive) {
        throw new AppError('User account has been disabled', 403);
    }
    res.status(200).json({
        success: true,
        message: 'User details fetched successfully',
        data: {
            user: buildUserResponse(user),
            profile: user.profile,
            lastLoginAt: user.lastLoginAt
        }
    })
})

module.exports = {
    register,
    login,
    refresh,
    logout,
    getCurrentUser
}