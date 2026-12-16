const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const { ROLES } = require('../constants/roles');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        match: [
            /^\S+@\S+\.\S+$/,
            'Please enter a valid email'
        ],
        unique: true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        enum: Object.values(ROLES),
        default: ROLES.TEAM_MEMBER
    },
    permissions: {
        type: [String],
        default: []
    },
    profile: {
        avatar: {
            type: String,
            default: ''
        },

        phone: {
            type: String,
            default: ''
        },
        bio: {
            type: String,
            default: ''
        }
    },
    refreshTokenVersion: {
        type: Number,
        default: 0
    },

    lastLoginAt: {
        type: Date
    },

    isActive: {
        type: Boolean,
        default: true
    }
},
    {
        timestamps: true
    }
);
userSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return;
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});
userSchema.methods.comparePassword = async function (password) {
    return bcrypt.compare(
        password,//plain password from user
        this.password//hashed password from db
    );
}
module.exports = mongoose.model('User', userSchema);