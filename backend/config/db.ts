import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
  const URI = process.env.MONGODB_URI;

  if (!URI) {
    throw new Error("MONGODB_URI is not defined in environment variables");
  }

  try {
    // Register database event listeners
    mongoose.connection.on("connected", () => {
      console.log("MongoDB connected successfully");
    });

    mongoose.connection.on("error", (error) => {
      console.error("MongoDB connection error:", error);
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("MongoDB disconnected");
    });

    // Connect to MongoDB
    await mongoose.connect(URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error);
    throw error;
  }
};

export default connectDB;
