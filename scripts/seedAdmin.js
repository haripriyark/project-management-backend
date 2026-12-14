require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/models/User');
const { ROLES } = require('../src/constants/roles');

const admin = {
    name: 'Admin',
    email: 'admin@gmail.com',
    password: 'password123'
};

const seedAdmin = async (admin) => {
    const { name, email, password } = admin;
    const role = ROLES.ADMIN;
    try {
        console.log(`Initailing admin seed`);
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI missing");
        }
        await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MongoDB connected`);
        const userExists = await User.findOne({ email });
        if (userExists) {
            console.log(`User-${email} exists`);
            return;
        }
        const user = await User.create({
            name,
            email,
            password,
            role,
            permissions: [],
        });
        console.log(`Created ${role}:${admin.email} : `, {
            id: user._id,
            email: user.email,
            role: user.role,
            permissions: user.permissions
        });

    } catch (error) {
        console.error(`Admin seed failed:`, error);
    }
    finally {
        await mongoose.connection.close();
        console.log("MongoDB connection closed");
    }
}
seedAdmin(admin);