import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import { redis } from "../config/redis.js";
import Task from "../models/Task.js";

await mongoose.connect(process.env.MONGO_URI);
console.log("✅ Mongo connected");
console.log("🚀 Worker started...");

const startWorker = async () => {
  while (true) {
    try {
      const data = await redis.rpop("taskQueue");

      if (data) {
        const job = JSON.parse(data);

        console.log("🔥 Processing:", job);

        // 🟡 status running
        await Task.findByIdAndUpdate(job.taskId, {
          status: "running",
          $push: { logs: "Task started" },
        });

        let result = "";

        if (job.operation === "uppercase") {
          result = job.inputText.toUpperCase();
        } else if (job.operation === "lowercase") {
          result = job.inputText.toLowerCase();
        } else if (job.operation === "reverse") {
          result = job.inputText.split("").reverse().join("");
        } else if (job.operation === "wordcount") {
          result = job.inputText.split(" ").length.toString();
        } else {
          throw new Error("Invalid operation");
        }

        // 🟢 success update
        await Task.findByIdAndUpdate(job.taskId, {
          status: "success",
          result: result,
          $push: { logs: "Task completed ✅" },
        });

        console.log("✅ Task done:", result);
      }

      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (error) {
      console.error("❌ Worker error:", error.message);
    }
  }
};

startWorker();