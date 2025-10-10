import express from "express";
import dotenv from "dotenv";
import { router as scriptRouter } from "./routes/scriptRoutes";
import { errorHandler } from "./middlewares/errorHandler";
import { logger } from "./config/logger";

dotenv.config();

const app = express();
app.use(express.json());

// Routes
app.use("/api/script", scriptRouter);

// Error Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  logger.info(`🚀 Server running on port ${PORT}`);
});
