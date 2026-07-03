require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { passport } = require("./middleware/authentication");
const errorHandler = require("./middleware/errorHandler");
const authRouter = require("./routes/auth.routes");
const viewRouter = require("./routes/view.routes");
const editorRouter = require("./routes/editor.routes");

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

// --- CORS ---
// Allowed origins driven by env so prod can be tight while dev stays open.
// CORS_ORIGIN can be a single origin or a comma-separated list.
app.use(
    cors({
        origin: (origin, callback) => {
            // Allow non-browser tools (curl, Postman, server-to-server)
            // where origin is undefined.
            if (!origin) return callback(null, true);

            if (allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(new Error(`CORS blocked: ${origin}`));
        },
    })
);

// Parse incoming JSON request bodies
app.use(express.json());

// Initialize Passport
app.use(passport.initialize());

app.get("/", (req, res) =>
    res.json({
        status: 200,
        message: "Ready for development.",
    })
);

// Authentication Routes
app.use("/auth", authRouter);
app.use("/view", viewRouter);
app.use("/editor", editorRouter);

// Everything else => 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found.",
    });
});

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`📚 Blog API running on port ${PORT}`);
});