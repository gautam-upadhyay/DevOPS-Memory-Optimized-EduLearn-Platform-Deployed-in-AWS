import mongoose from "mongoose";

const hasPlaceholder = (uri) =>
  !uri || /<[^>]+>|replace-with/i.test(String(uri));

export const connectDB = async () => {
  const configuredUri = process.env.MONGODB_URI;

  // If a real Atlas URI is provided, use it directly.
  if (configuredUri && !hasPlaceholder(configuredUri)) {
    const connection = await mongoose.connect(configuredUri);
    console.log(`MongoDB connected: ${connection.connection.host}`);
    return;
  }

  // Otherwise, spin up an in-memory MongoDB for local development.
  console.log(
    "MONGODB_URI has placeholder values — starting in-memory MongoDB for local development...",
  );

  const { MongoMemoryServer } = await import("mongodb-memory-server");
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  const connection = await mongoose.connect(uri);
  console.log(
    `In-memory MongoDB connected: ${connection.connection.host} (data resets on restart)`,
  );
};
