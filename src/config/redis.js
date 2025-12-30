import { createClient } from "redis";

export const redis = createClient();

export const connectRedis = async () => {
  redis.on("error", err => console.error("Redis Error", err));
  await redis.connect();
  console.log("Redis connected"); 
};
