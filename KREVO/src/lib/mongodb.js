// ==========================================
// KREVO - MongoDB Atlas Connection (Mongoose)
// Uses global caching so Next.js hot-reloads & serverless
// functions reuse the same connection.
// ==========================================

import mongoose from "mongoose";

const cached = global.mongoose || { conn: null, promise: null };
global.mongoose = cached;

export async function connectDB() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error(
      "MONGODB_URI is not configured. Please add it to .env.local."
    );
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(mongoUri, {
      bufferCommands: false,
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
