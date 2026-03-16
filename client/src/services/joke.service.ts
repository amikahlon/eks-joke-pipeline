export interface JokeData {
  id: string;
  joke: string;
  length: number;
}

export interface JokeApiResponse {
  success: boolean;
  data: JokeData;
  message?: string;
}

const API_BASE_URL = "/api";

export class JokeService {
  public static async getRandomJoke(): Promise<JokeData> {
    const response = await fetch(`${API_BASE_URL}/jokes/random`, {
      method: "GET",
      cache: "no-store",
    });

    const data: JokeApiResponse = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Failed to fetch joke");
    }

    return data.data;
  }
}
