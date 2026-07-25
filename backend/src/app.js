import express from "express";
import cors from "cors";
import helmet from "helmet";

import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";
const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

import authRoutes from "./routes/authRoutes.js";

app.use("/api/auth", authRoutes);


// 👇 add this
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


import taskRoutes from "./routes/taskRoutes.js";

app.use("/api/tasks", taskRoutes);

export default app;