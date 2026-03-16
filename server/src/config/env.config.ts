import dotenv from "dotenv";

dotenv.config();

const parsePort = (value: string | undefined, fallback: number): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export const env = {
  port: parsePort(process.env.PORT, 4000),
  clientOrigin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
  dadJokeApiUrl: process.env.DAD_JOKE_API_URL || "https://icanhazdadjoke.com/",
  appName: process.env.APP_NAME || "eks-joke-pipeline",
};
