
import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import helmet from "helmet";
import cors from "cors";

import userRoutes from "./routes/user.routes";

const app = express();

// CORS configuration
const allowedOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(helmet());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

app.use(express.json({ limit: "1mb" }));
app.use(
  express.urlencoded({
    extended: true,
    limit: "1mb",
  }),
);

// Health check
app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
  });
});

// API routes
app.use("/user", userRoutes);

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Centralized error handler
app.use(
  (
    err: unknown,
    _req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    console.error("Unhandled error:", err);

    if (res.headersSent) {
      return next(err);
    }

    if (err instanceof Error && err.message === "Not allowed by CORS") {
      return res.status(403).json({
        success: false,
        message: "Origin not allowed",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  },
);

export default app;
