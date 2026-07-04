// view.service.js

const fs = require("fs");
const path = require("path");

const prisma = require("../lib/prisma");

// Posts
const getPosts = async () => {
    const posts = await prisma.post.findMany({
        where: {
            published: true,
        },

        orderBy: {
            publishedAt: "desc",
        },

        include: {
            author: {
                select: {
                    id: true,
                    name: true,
                },
            },

            categories: true,
        },
    });

    return posts;
};

const getPostById = async (postId) => {
    const post = await prisma.post.findFirst({
        where: {
            id: Number(postId),
            published: true,
        },

        include: {
            author: {
                select: {
                    id: true,
                    name: true,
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

    if (!post) throw new Error("Post not found.");

    return post;
};

// Comments
const getComments = async (postId) => {
    const comments = await prisma.comment.findMany({
        where: {
            postId: Number(postId),
        },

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
    });

    return comments;
};

const createComment = async (postId, commentData, authorId) => {
    const { content, } = commentData;

    const comment = await prisma.comment.create({
        data: {
            content,

            post: {
                connect: {
                    id: Number(postId),
                },
            },

            author: {
                connect: {
                    id: authorId,
                },
            },
        },

        include: {
            author: {
                select: {
                    id: true,
                    name: true,
                },
            },
        },
    });

    return comment;
};

// Categories
const getCategories = async () => {
    const categories = await prisma.category.findMany({
        orderBy: {
            name: "asc",
        },

        include: {
            _count: {
                select: {
                    posts: {
                        where: {
                            published: true,
                        },
                    },
                },
            },
        },
    });

    return categories;
};

const getCategoryPosts = async (categoryId) => {
    const category = await prisma.category.findUnique({
        where: {
            id: Number(categoryId),
        },

        include: {
            posts: {
                where: {
                    published: true,
                },

                orderBy: {
                    publishedAt: "desc",
                },

                include: {
                    author: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },

                    categories: true,
                },
            },
        },
    });

    if (!category) throw new Error("Category not found.");

    return category.posts;
};

// Current User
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

            profile: {
                select: {
                    bio: true,
                    avatar: true,
                },
            },

            createdAt: true,
            updatedAt: true,
        },
    });

    if (!user) throw new Error("User not found.");

    return user;
};

const updateCurrentUser = async (userId, userData) => {
    const { name, } = userData;

    const user = await prisma.user.update({
        where: {
            id: userId,
        },

        data: {
            name,
        },

        select: {
            id: true,
            email: true,
            name: true,
            role: true,

            profile: {
                select: {
                    bio: true,
                    avatar: true,
                },
            },

            createdAt: true,
            updatedAt: true,
        },
    });

    return user;
};

const getProfile = async (userId) => {
    const profile = await prisma.profile.findUnique({
        where: {
            userId,
        },
    });

    return profile;
};

const updateProfile = async (userId, profileData, imageFile,) => {
    const { bio, } = profileData;

    const existingProfile = await prisma.profile.findUnique({
        where: {
            userId,
        },
    });

    let avatar;

    if (imageFile) {
        avatar = `/images/avatars/${imageFile.filename}`;

        if (existingProfile?.avatar) {
            const oldImagePath = path.join(
                __dirname,
                "..",
                "public",
                existingProfile.avatar.replace(/^\//, ""),
            );

            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }
        }
    }

    const profile = await prisma.profile.upsert({
        where: {
            userId,
        },

        update: {
            bio,

            ...(avatar && {
                avatar,
            }),
        },

        create: {
            bio,
            avatar,

            user: {
                connect: {
                    id: userId,
                },
            },
        },
    });

    return profile;
};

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