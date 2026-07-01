const { Router } = require("express");
const authController = require("../controllers/auth.controller");
const { authenticateJWT } = require("../middleware/authentication");

const authRouter = Router();

// Authentication
authRouter.post("/register", authController.register);
authRouter.post("/login", authController.login);
authRouter.post("/logout", authController.logout);

// Protected route
authRouter.get("/me", authenticateJWT, authController.me);
authRouter.patch("/password", authenticateJWT, authController.updatePassword);

module.exports = authRouter;