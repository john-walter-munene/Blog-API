// editor.controller.js

const imageHandler = require("../middleware/imageHandler");
const editorService = require("../services/editor.service");

// Posts
const createPost = [
    imageHandler("posts").single("coverImage"),

    async (req, res, next) => {
        try {
            const post = await editorService.createPost(
                req.body,
                req.user.id,
                req.file,
            );

            res.status(201).json({
                message: "Post created successfully.",
                post,
            });
        } catch (error) {
            next(error);
        }
    },
];

const getPosts = async (req, res, next) => {
    try {
        const posts = await editorService.getPosts();

        res.status(200).json({ posts, });
    } catch (error) {
        next(error);
    }
};

const getPostById = async (req, res, next) => {
    try {
        const { postId, } = req.params;
        const post = await editorService.getPostById(postId);

        res.status(200).json({ post, });
    } catch (error) {
        next(error);
    }
};

const updatePost = [
    imageHandler("posts").single("coverImage"),

    async (req, res, next) => {
        try {
            const { postId, } = req.params;

            const post = await editorService.updatePost(
                postId,
                req.body,
                req.file,
            );

            res.status(200).json({
                message: "Post updated successfully.",
                post,
            });
        } catch (error) {
            next(error);
        }
    },
];

const deletePost = async (req, res, next) => {
    try {
        const { postId, } = req.params;
        const result = await editorService.deletePost(postId);

        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

const publishPost = async (req, res, next) => {
    try {
        const { postId, } = req.params;
        const post = await editorService.publishPost(postId);

        res.status(200).json({
            message: "Post published successfully.",
            post,
        });
    } catch (error) {
        next(error);
    }
};

const unpublishPost = async (req, res, next) => {
    try {
        const { postId, } = req.params;
        const post = await editorService.unpublishPost(postId);

        res.status(200).json({
            message: "Post unpublished successfully.",
            post,
        });
    } catch (error) {
        next(error);
    }
};

// Comments
const getComments = async (req, res, next) => {
    try {
        const comments = await editorService.getComments();

        res.status(200).json({ comments, });
    } catch (error) {
        next(error);
    }
};

const deleteComment = async (req, res, next) => {
    try {
        const { commentId, } = req.params;
        const result = await editorService.deleteComment(commentId);

        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

// Categories
const createCategory = async (req, res, next) => {
    try {
        const category = await editorService.createCategory(req.body);

        res.status(201).json({
            message: "Category created successfully.",
            category,
        });
    } catch (error) {
        next(error);
    }
};

const getCategories = async (req, res, next) => {
    try {
        const categories = await editorService.getCategories();

        res.status(200).json({ categories, });
    } catch (error) {
        next(error);
    }
};

const updateCategory = async (req, res, next) => {
    try {
        const { categoryId, } = req.params;

        const category = await editorService.updateCategory(
            categoryId,
            req.body,
        );

        res.status(200).json({
            message: "Category updated successfully.",
            category,
        });
    } catch (error) {
        next(error);
    }
};

const deleteCategory = async (req, res, next) => {
    try {
        const { categoryId, } = req.params;
        const result = await editorService.deleteCategory(categoryId);

        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

// Users
const getUsers = async (req, res, next) => {
    try {
        const users = await editorService.getUsers();

        res.status(200).json({ users, });
    } catch (error) {
        next(error);
    }
};

const updateUserRole = async (req, res, next) => {
    try {
        const { userId, } = req.params;

        const user = await editorService.updateUserRole(
            userId,
            req.body,
        );

        res.status(200).json({
            message: "User role updated successfully.",
            user,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    // Posts
    createPost,
    getPosts,
    getPostById,
    updatePost,
    deletePost,
    publishPost,
    unpublishPost,

    // Comments
    getComments,
    deleteComment,

    // Categories
    createCategory,
    getCategories,
    updateCategory,
    deleteCategory,

    // Users
    getUsers,
    updateUserRole,
};