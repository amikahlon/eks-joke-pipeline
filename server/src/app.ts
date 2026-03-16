import express, { Application } from "express";
import cors from "cors";
import { env } from "./config/env.config";
import jokeRoutes from "./routes/joke.routes";
import systemRoutes from "./routes/system.routes";

const app: Application = express();

app.use(
  cors({
    origin: env.clientOrigin,
  }),
);

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
  });
});

app.use("/api/jokes", jokeRoutes);
app.use("/api/system", systemRoutes);

app.listen(env.port, () => {
  console.log(`Server is running on http://localhost:${env.port}`);
});
