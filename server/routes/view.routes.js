// view.routes.js

const { Router } = require("express");
const { authenticateJWT } = require("../middleware/authentication");
const viewController = require("../controllers/view.controller");

const viewRouter = Router();

// Posts
viewRouter.get("/posts", viewController.getPosts);
viewRouter.get("/posts/:postId", viewController.getPostById);

// Comments
viewRouter.get("/posts/:postId/comments", viewController.getComments);
viewRouter.post("/posts/:postId/comments", authenticateJWT, viewController.createComment,);

// Categories
viewRouter.get("/categories", viewController.getCategories);
viewRouter.get("/categories/:categoryId/posts", viewController.getCategoryPosts,);

// Current User
viewRouter.get("/users/me", authenticateJWT, viewController.getCurrentUser,);
viewRouter.patch("/users/me", authenticateJWT, viewController.updateCurrentUser,);
viewRouter.get("/users/me/profile", authenticateJWT, viewController.getProfile,);
viewRouter.patch("/users/me/profile", authenticateJWT, viewController.updateProfile,);

module.exports = viewRouter;