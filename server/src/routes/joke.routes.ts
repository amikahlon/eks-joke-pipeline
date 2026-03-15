import { Router } from "express";
import { JokeController } from "../controllers/joke.controller";

const router = Router();
const jokeController = new JokeController();

router.get("/random", (req, res) => jokeController.getRandomJoke(req, res));

export default router;
