// prisma/seed.js

const bcrypt = require("bcryptjs");

const prisma = require("../lib/prisma");

async function main() {
    // Passwords
    const adminPassword = await bcrypt.hash("admin123", 10);
    const userPassword = await bcrypt.hash("user123", 10);

    // Users
    const admin = await prisma.user.upsert({
        where: {
            email: "admin@example.com",
        },

        update: {},

        create: {
            email: "admin@example.com",
            name: "Admin User",
            password: adminPassword,
            role: "ADMIN",
        },
    });

    const user = await prisma.user.upsert({
        where: {
            email: "user@example.com",
        },

        update: {},

        create: {
            email: "user@example.com",
            name: "Regular User",
            password: userPassword,
            role: "USER",
        },
    });

    // Categories
    const javascript = await prisma.category.upsert({
        where: { name: "JavaScript", },
        update: {},
        create: { name: "JavaScript", },
    });

    const node = await prisma.category.upsert({
        where: { name: "Node.js", },
        update: {},
        create: { name: "Node.js", },
    });

    const express = await prisma.category.upsert({
        where: { name: "Express", },
        update: {},
        create: { name: "Express", },
    });

    const prismaCategory = await prisma.category.upsert({
        where: { name: "Prisma", },
        update: {},
        create: { name: "Prisma", },
    });

    const postgres = await prisma.category.upsert({
        where: { name: "PostgreSQL", },
        update: {},
        create: { name: "PostgreSQL", },
    });

    // Posts
    await prisma.post.createMany({
        data: [
            {
                title: "Getting Started with Express",
                content: "Introduction to Express.",
                published: true,
                publishedAt: new Date(),
                authorId: admin.id,
            },

            {
                title: "Understanding Prisma",
                content: "Introduction to Prisma ORM.",
                published: true,
                publishedAt: new Date(),
                authorId: admin.id,
            },

            {
                title: "JWT Authentication",
                content: "Working with Passport and JWT.",
                published: true,
                publishedAt: new Date(),
                authorId: admin.id,
            },

            {
                title: "Future Features",
                content: "Upcoming improvements.",
                published: false,
                authorId: admin.id,
            },
        ],

        skipDuplicates: true,
    });

    // Connect categories
    const posts = await prisma.post.findMany();

    await prisma.post.update({
        where: {
            id: posts[0].id,
        },

        data: {
            categories: {
                connect: [
                    { id: express.id, },
                    { id: node.id, },
                ],
            },
        },
    });

    await prisma.post.update({
        where: {
            id: posts[1].id,
        },

        data: {
            categories: {
                connect: [
                    { id: prismaCategory.id, },
                    { id: postgres.id, },
                ],
            },
        },
    });

    await prisma.post.update({
        where: {
            id: posts[2].id,
        },

        data: {
            categories: {
                connect: [
                    { id: node.id, },
                    { id: javascript.id, },
                ],
            },
        },
    });

    // Comments
    await prisma.comment.createMany({
        data: [
            {
                content: "Great article!",
                authorId: user.id,
                postId: posts[0].id,
            },

            {
                content: "Very helpful.",
                authorId: user.id,
                postId: posts[1].id,
            },

            {
                content: "Looking forward to more posts.",
                authorId: user.id,
                postId: posts[2].id,
            },
        ],

        skipDuplicates: true,
    });

    console.log("🌱 Database seeded successfully.");
}

main()
    .catch((error) => {
        console.error(error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });