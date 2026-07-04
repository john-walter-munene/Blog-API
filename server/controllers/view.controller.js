// view.controller.js

const imageHandler = require("../middleware/imageHandler");
const viewService = require("../services/view.service");

// Posts
const getPosts = async (req, res, next) => {
    try {
        const posts = await viewService.getPosts();

        res.status(200).json({ posts, });
    } catch (error) {
        next(error);
    }
};

const getPostById = async (req, res, next) => {
    try {
        const { postId, } = req.params;
        const post = await viewService.getPostById(postId);

        res.status(200).json({ post, });
    } catch (error) {
        next(error);
    }
};

// Comments
const getComments = async (req, res, next) => {
    try {
        const { postId, } = req.params;
        const comments = await viewService.getComments(postId);

        res.status(200).json({ comments, });
    } catch (error) {
        next(error);
    }
};

const createComment = async (req, res, next) => {
    try {
        const { postId, } = req.params;
        const comment = await viewService.createComment(
            postId,
            req.body,
            req.user.id,
        );

        res.status(201).json({
            message: "Comment created successfully.",
            comment,
        });
    } catch (error) {
        next(error);
    }
};

// Categories
const getCategories = async (req, res, next) => {
    try {
        const categories = await viewService.getCategories();

        res.status(200).json({ categories, });
    } catch (error) {
        next(error);
    }
};

const getCategoryPosts = async (req, res, next) => {
    try {
        const { categoryId, } = req.params;
        const posts = await viewService.getCategoryPosts(categoryId);

        res.status(200).json({ posts, });
    } catch (error) {
        next(error);
    }
};

// Current User
const getCurrentUser = async (req, res, next) => {
    try {
        const user = await viewService.getCurrentUser(req.user.id);

        res.status(200).json({ user, });
    } catch (error) {
        next(error);
    }
};

const updateCurrentUser = async (req, res, next) => {
    try {
        const user = await viewService.updateCurrentUser(
            req.user.id,
            req.body,
        );

        res.status(200).json({
            message: "User updated successfully.",
            user,
        });
    } catch (error) {
        next(error);
    }
};

const getProfile = async (req, res, next) => {
    try {
        const profile = await viewService.getProfile(req.user.id);

        res.status(200).json({ profile, });
    } catch (error) {
        next(error);
    }
};

const updateProfile = [
    imageHandler("avatars").single("avatar"),

    async (req, res, next) => {
        try {
            const profile = await viewService.updateProfile(
                req.user.id,
                req.body,
                req.file,
            );

            res.status(200).json({
                message: "Profile updated successfully.",
                profile,
            });
        } catch (error) {
            next(error);
        }
    },
];

module.exports = {
    // Posts
    getPosts,
    getPostById,

    // Comments
    getComments,
    createComment,

    // Categories
    getCategories,
    getCategoryPosts,

    // Current User
    getCurrentUser,
    updateCurrentUser,

    getProfile,
    updateProfile,
};