// editor.routes.js
const { Router } = require("express");
const { authenticateJWT } = require("../middleware/authentication");
const authorizeAdmin = require("../middleware/authorizeAdmin");
const editorController = require("../controllers/editor.controller");

const editorRouter = Router();

// Protect all editor routes
editorRouter.use(authenticateJWT);
editorRouter.use(authorizeAdmin);

// Posts
editorRouter.post("/posts", editorController.createPost);

editorRouter.get("/posts/manage", editorController.getPosts);
editorRouter.get("/posts/manage/:postId", editorController.getPostById);

editorRouter.patch("/posts/:postId", editorController.updatePost);
editorRouter.delete("/posts/:postId", editorController.deletePost);

editorRouter.patch("/posts/:postId/publish", editorController.publishPost);
editorRouter.patch("/posts/:postId/unpublish", editorController.unpublishPost);

// Comments
editorRouter.get("/comments", editorController.getComments);
editorRouter.delete("/comments/:commentId", editorController.deleteComment);

// Categories
editorRouter.post("/categories", editorController.createCategory);
editorRouter.get("/categories/manage", editorController.getCategories);
editorRouter.patch("/categories/:categoryId", editorController.updateCategory);
editorRouter.delete("/categories/:categoryId", editorController.deleteCategory);

// Users
editorRouter.get("/users", editorController.getUsers);
editorRouter.patch("/users/:userId/role", editorController.updateUserRole);

module.exports = editorRouter;