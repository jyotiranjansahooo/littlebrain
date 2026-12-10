
import "dotenv/config";

import { createServer } from "http";
import mongoose from "mongoose";

import app from "./app";
import connectDB from "./config/db";

const PORT = Number(process.env.PORT) || 3000;

const startServer = async (): Promise<void> => {
  try {
    await connectDB();
    const server = createServer(app);

    // 3. Start listening
    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

    // 4. Handle server errors
    server.on("error", (error: NodeJS.ErrnoException) => {
      console.error("HTTP server error:", error);
      process.exit(1);
    });

    // 5. Graceful shutdown
    let isShuttingDown = false;

    const shutdown = (signal: string): void => {
      if (isShuttingDown) return;

      isShuttingDown = true;
      console.log(`${signal} received. Shutting down...`);

      server.close(async (error) => {
        if (error) {
          console.error("HTTP server shutdown error:", error);
          process.exitCode = 1;
        }

        try {
          await mongoose.disconnect();
          console.log("MongoDB disconnected successfully");
        } catch (dbError) {
          console.error("MongoDB shutdown error:", dbError);
          process.exitCode = 1;
        }

        console.log("Application shutdown complete");
      });
    };

    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));

  } catch (error) {
    console.error("Application startup failed:", error);
    process.exit(1);
  }
};

startServer();
