import mongoose from "mongoose";

// Requirements 12–14: Atlas credentials are read only from the backend environment.
function redactConnectionDetails(message, uri) {
  const withoutConfiguredUri = uri
    ? message.split(uri).join("[REDACTED_MONGO_URI]")
    : message;

  return withoutConfiguredUri
    .replace(/mongodb(?:\+srv)?:\/\/[^\s"'`<>]+/gi, "[REDACTED_MONGO_URI]")
    .replace(
      /\b(password|passwd|pwd|username|user|token|secret)\b(\s*[:=]\s*)(?:"[^"]*"|'[^']*'|[^\s,;]+)/gi,
      "$1$2[REDACTED]",
    );
}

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
    const errorName = error instanceof Error ? error.name : "UnknownError";
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("MongoDB connection error:", {
      name: redactConnectionDetails(errorName, uri),
      message: redactConnectionDetails(errorMessage, uri),
    });
    throw new Error("MongoDB connection failed. Check MONGO_URI, Atlas credentials, and network access.", {
      cause: error,
    });
  }
  console.info(`Connected to ${useLocalDatabase ? "local MongoDB" : "MongoDB Atlas"}.`);
}
