// auth.controller.js

const passport = require("passport");
const authService = require("../services/auth.service");

const register = async (req, res, next) => {
    try {
        const user = await authService.register(req.body);

        res.status(201).json({
            message: "User registered successfully.",
            user,
        });
    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    passport.authenticate("local", { session: false }, async (error, user, info) => {
        try {
            if (error) {
                return next(error);
            }

            if (!user) {
                return res.status(401).json({ message: info.message, });
            }

            const loginResult = await authService.login(user);

            return res.status(200).json({
                message: "Login successful.",
                ...loginResult,
            });
        } catch (error) {
            next(error);
        }
    })(req, res, next);
};

const logout = async (req, res, next) => {
    try {
        const result = await authService.logout();

        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

const me = async (req, res, next) => {
    try {
        const user = await authService.getCurrentUser(req.user.id);

        res.status(200).json({
            user,
        });
    } catch (error) {
        next(error);
    }
};

const updatePassword = async (req, res, next) => {
    try {
        const result = await authService.updatePassword(
            req.user.id,
            req.body
        );

        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    register,
    login,
    logout,
    me,
    updatePassword,
};