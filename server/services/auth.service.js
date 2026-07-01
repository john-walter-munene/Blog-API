// auth.service.js

const prisma = require("../lib/prisma");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (userData) => {
    const { email, name, password } = userData;

    // Ensure email does not already exist in the database
    const existingUser = await prisma.user.findUnique({ where: { email, }, });
    if (existingUser) throw new Error("Email is already registered.");
    
    // Hash the password before storing it in the database
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: {
            email,
            name,
            password: hashedPassword,
        },
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            createdAt: true,
            updatedAt: true,
        },
    });

    return user;
};

const login = async (user) => {
    const payload = {
        id: user.id,
        email: user.email,
        role: user.role,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || "2h",
    });

    return {
        token,
        user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
        },
    };
};

const logout = async () => {
    return {
        message: "Logout successful.",
    };
};

const getCurrentUser = async (userId) => {
    const user = await prisma.user.findUnique({
        where: {
            id: userId,
        },
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            createdAt: true,
            updatedAt: true,
        },
    });

    if (!user) throw new Error("User not found.");

    return user;
};

const updatePassword = async (userId, passwords) => {
    const { currentPassword, newPassword } = passwords;

    // Ensure the user exists 
    const user = await prisma.user.findUnique({ where: { id: userId, }, });
    if (!user) throw new Error("User not found.");

    // Ensure the current password matches the stored password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) throw new Error("Current password is incorrect.");
    
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
        where: { id: userId, },
        data: { password: hashedPassword, },
    });

    return {
        message: "Password updated successfully.",
    };
};

module.exports = {
    register,
    login,
    logout,
    getCurrentUser,
    updatePassword,
};