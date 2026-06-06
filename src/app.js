import express from "express";
import morgan from "morgan";
import uploadRoutes from "./routes/upload.routes.js";
import globalErrorHandler from "./middlewares/globalError-handler.js";

const app = express();

/**
 * Application Middleware
 */
app.use(morgan("dev"));
app.use(express.json());

/**
 * Application Routes
 */
app.use("/api/v1/uploads", uploadRoutes);

/**
 * Health Check Endpoint
 */
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

/**
 * Global Error Handler
 */
app.use(globalErrorHandler);

export default app;
