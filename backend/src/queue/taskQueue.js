import { redis } from "../config/redis.js";

export const pushToQueue = async (task) => {
  try {
    await redis.lpush("taskQueue", JSON.stringify(task)); // 👈 yaha fix

    console.log("✅ Task added to queue");
  } catch (error) {
    console.error("❌ Queue error:", error);
  }
};