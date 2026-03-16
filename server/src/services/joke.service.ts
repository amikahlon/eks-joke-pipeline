import { env } from "../config/env.config";
import { DadJokeApiResponse, JokeResponse } from "../types/joke.types";

export class JokeService {
  private readonly jokeApiUrl: string;
  private readonly userAgent: string;

  constructor() {
    this.jokeApiUrl = env.dadJokeApiUrl;
    this.userAgent = env.appName;
  }

  public async getRandomJoke(): Promise<JokeResponse> {
    const response = await fetch(this.jokeApiUrl, {
      headers: {
        Accept: "application/json",
        "User-Agent": this.userAgent,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch dad joke");
    }

    const data: DadJokeApiResponse = await response.json();

    return {
      id: data.id,
      joke: data.joke,
      length: data.joke.length,
    };
  }
}
