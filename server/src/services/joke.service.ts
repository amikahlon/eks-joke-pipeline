export interface DadJokeApiResponse {
  id: string;
  joke: string;
  status: number;
}

export interface JokeResponse {
  id: string;
  joke: string;
  length: number;
}

export class JokeService {
  private readonly jokeApiUrl: string;
  private readonly userAgent: string;

  constructor() {
    this.jokeApiUrl =
      process.env.DAD_JOKE_API_URL || "https://icanhazdadjoke.com/";
    this.userAgent = process.env.APP_NAME || "eks-joke-pipeline";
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
