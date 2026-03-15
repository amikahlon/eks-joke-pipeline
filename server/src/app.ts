import express, { Application } from "express";
import cors from "cors";
import dotenv from "dotenv";
import jokeRoutes from "./routes/joke.routes";
import systemRoutes from "./routes/system.routes";

dotenv.config();

const app: Application = express();

const PORT = Number(process.env.PORT) || 4000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:3000";

app.use(
  cors({
    origin: CLIENT_ORIGIN,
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

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
