// editor.service.js

const prisma = require("../lib/prisma");

// Posts
const createPost = async (postData, authorId, imageFile) => {
    const {
        title,
        content,
        categoryIds = [],
    } = postData;

    const post = await prisma.post.create({
        data: {
            title,
            content,

            imageUrl: imageFile
                ? `/images/${imageFile.filename}`
                : null,

            author: {
                connect: {
                    id: authorId,
                },
            },

            categories: {
                connect: categoryIds.map((id) => ({
                    id,
                })),
            },
        },

        include: {
            author: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },

            categories: true,
        },
    });

    return post;
};

const getPosts = async () => {
    const posts = await prisma.post.findMany({
        orderBy: {
            createdAt: "desc",
        },

        include: {
            author: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },

            categories: true,
        },
    });

    return posts;
};

const getPostById = async (postId) => {
    const post = await prisma.post.findUnique({
        where: {
            id: Number(postId),
        },

        include: {
            author: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },

            categories: true,

            comments: {
                orderBy: {
                    createdAt: "desc",
                },

                include: {
                    author: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            },
        },
    });

    if (!post) {
        throw new Error("Post not found.");
    }

    return post;
};

const updatePost = async (postId, postData, imageFile) => {
    const {
        title,
        content,
        categoryIds = [],
    } = postData;

    const updateData = {
        title,
        content,

        categories: {
            set: [],

            connect: categoryIds.map((id) => ({
                id,
            })),
        },
    };

    if (imageFile) {
        updateData.imageUrl = `/images/${imageFile.filename}`;
    }

    const post = await prisma.post.update({
        where: {
            id: Number(postId),
        },

        data: updateData,

        include: {
            author: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },

            categories: true,
        },
    });

    return post;
};

const deletePost = async (postId) => {
    await prisma.post.delete({
        where: {
            id: Number(postId),
        },
    });

    return {
        message: "Post deleted successfully.",
    };
};

const publishPost = async (postId) => {
    const post = await prisma.post.update({
        where: {
            id: Number(postId),
        },

        data: {
            published: true,
            publishedAt: new Date(),
        },

        include: {
            author: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },

            categories: true,
        },
    });

    return post;
};

const unpublishPost = async (postId) => {
    const post = await prisma.post.update({
        where: {
            id: Number(postId),
        },

        data: {
            published: false,
            publishedAt: null,
        },

        include: {
            author: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },

            categories: true,
        },
    });

    return post;
};

// Comments
const getComments = async () => {
    const comments = await prisma.comment.findMany({
        orderBy: {
            createdAt: "desc",
        },

        include: {
            post: {
                select: {
                    id: true,
                    title: true,
                },
            },

            author: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },
        },
    });

    return comments;
};

const deleteComment = async (commentId) => {
    await prisma.comment.delete({
        where: {
            id: Number(commentId),
        },
    });

    return {
        message: "Comment deleted successfully.",
    };
};

// Categories
const createCategory = async (categoryData) => {
    const { name, } = categoryData;

    const category = await prisma.category.create({
        data: {
            name,
        },
    });

    return category;
};

const getCategories = async () => {
    const categories = await prisma.category.findMany({
        orderBy: {
            name: "asc",
        },

        include: {
            _count: {
                select: {
                    posts: true,
                },
            },
        },
    });

    return categories;
};

const updateCategory = async (categoryId, categoryData) => {
    const { name, } = categoryData;

    const category = await prisma.category.update({
        where: {
            id: Number(categoryId),
        },

        data: {
            name,
        },
    });

    return category;
};

const deleteCategory = async (categoryId) => {
    await prisma.category.delete({
        where: {
            id: Number(categoryId),
        },
    });

    return {
        message: "Category deleted successfully.",
    };
};

// Users
const getUsers = async () => {
    const users = await prisma.user.findMany({
        orderBy: {
            createdAt: "desc",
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

    return users;
};

const updateUserRole = async (userId, userData) => {
    const { role, } = userData;

    const user = await prisma.user.update({
        where: {
            id: Number(userId),
        },

        data: {
            role,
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