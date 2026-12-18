const AppError = require('../utils/AppError');

const handleValidationError = (err) => {
    const message = Object.values(err.errors)
        .map(error => error.message)
        .join(", ");
    return new AppError(message, 400);
};

const handleDuplicateError = (err) => {
    const field = Object.keys(err.keyValue)[0];
    const message = `${field} already exists`;
    return new AppError(message, 409);
};

const handleCastError = (err) => {
    const message = `Invalid ${err.path}: ${err.value}`;
    return new AppError(message, 400);
};

const handleTokenError = (err) => {
    const message = `Invalid or expired token`;
    return new AppError(message, 401);
}
const errorHandler = (err, req, res, next) => {
    console.error(err);
    if (err.name === "ValidationError") {
        err = handleValidationError(err);
    } else if (err.code === 11000) {
        err = handleDuplicateError(err);
    } else if (err.name === "CastError") {
        err = handleCastError(err);
    } else if (
        err.name === "JsonWebTokenError" ||
        err.name === "TokenExpiredError") {
        err = handleTokenError(err);
    }
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';
    const response = {
        success: false,
        status: err.status,
        message: err.message
    };
    if (process.env.NODE_ENV === "development") {
        response.stack = err.stack;
    }
    res.status(err.statusCode).json(response);
}
module.exports = errorHandler;