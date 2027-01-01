import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () =>
      console.log("MongoDB Database Connected 🔗")
    );

    const mongoUri = process.env.MONGODB_URI?.trim();
    if (!mongoUri) {
      throw new Error("MONGODB_URI is not configured.");
      
    }

    const queryIndex = mongoUri.indexOf("?");
    const baseUri = queryIndex === -1 ? mongoUri : mongoUri.slice(0, queryIndex);
    const options = queryIndex === -1 ? "" : mongoUri.slice(queryIndex);

    await mongoose.connect(
      `${baseUri.replace(/\/+$/, "")}/quickblog${options}`
    );
  } catch (error) {
    console.error(
      "MongoDB connection failed:",
      error instanceof Error ? error.message : "Unknown error"
    );
    throw error;
  }
};

export default connectDB;
