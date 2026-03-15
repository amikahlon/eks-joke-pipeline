import { Request, Response } from "express";
import { JokeService } from "../services/joke.service";

const jokeService = new JokeService();

export class JokeController {
  public async getRandomJoke(_req: Request, res: Response): Promise<void> {
    try {
      const joke = await jokeService.getRandomJoke();

      res.status(200).json({
        success: true,
        data: joke,
      });
    } catch (error) {
      console.error("Error fetching joke:", error);

      res.status(500).json({
        success: false,
        message: "Failed to fetch joke",
      });
    }
  }
}
