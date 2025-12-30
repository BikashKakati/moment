import { connectDB } from "./config/db.js";
import { connectRedis } from "./config/redis.js";


export const bootstrap = async () => {
    const mongodb_uri = "mongodb+srv://moment_user:moment2025@cluster0.qctgb1e.mongodb.net/"
  await connectDB(mongodb_uri);
  await connectRedis();
};