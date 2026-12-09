import mongoose from "mongoose";

// Requirements 12–14: Atlas credentials are read only from the backend environment.
export async function connectDatabase() {
  const useLocalDatabase = process.env.MONGODB_USE_LOCAL === "true";
  if (useLocalDatabase && process.env.NODE_ENV === "production") {
    throw new Error("MONGODB_USE_LOCAL cannot be enabled in production.");
  }

  const uri = useLocalDatabase
    ? process.env.MONGODB_LOCAL_URI
    : process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!uri) {
    const setting = useLocalDatabase ? "MONGODB_LOCAL_URI" : "MONGO_URI";
    throw new Error(`${setting} is missing. Configure the selected database environment variable.`);
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  } catch (error) {
    throw new Error("MongoDB connection failed. Check MONGO_URI, Atlas credentials, and network access.", {
      cause: error,
    });
  }
  console.info(`Connected to ${useLocalDatabase ? "local MongoDB" : "MongoDB Atlas"}.`);
}
