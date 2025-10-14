import express from "express";
import dotenv from "dotenv";
dotenv.config();
import { router as scriptRouter } from "./routes/scriptRoutes";
import { router as authRouter } from "./routes/auth.routes";
import { errorHandler } from "./middlewares/errorHandler";
import { logger } from "./config/logger";
import { requireAuth } from "./middlewares/auth.middleware";
import cookieParser from "cookie-parser";

// dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/auth",authRouter);
app.use("/api/script", requireAuth,scriptRouter);

// Error Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  logger.info(`🚀 Server running on port ${PORT}`);
});
