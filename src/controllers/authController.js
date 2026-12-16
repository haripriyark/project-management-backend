const asyncHandler = require("../utils/asyncHandler");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const { generateAccessToken, generateRefreshToken } = require("../utils/jwt");
const sanitizeUser = require("../utils/sanitizeUser");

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
            user: sanitizeUser(user),
            accessToken,
            refreshToken
        }
    })
})
const login = asyncHandler(async (req, res) => {
    res.status(200).json({
        success: true
    })
})
const refresh = asyncHandler(async (req, res) => {
    res.status(200).json({
        success: true
    })
})
const logout = asyncHandler(async (req, res) => {
    res.status(200).json({
        success: true
    })
})
const getCurrentUser = asyncHandler(async (req, res) => {
    res.status(200).json({
        success: true
    })
})

module.exports = {
    register,
    login,
    refresh,
    logout,
    getCurrentUser
}