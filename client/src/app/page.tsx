"use client";

import { useEffect, useState } from "react";
import { JokeData, JokeService } from "@/services/joke.service";
import { SystemInfo, SystemService } from "@/services/system.service";

export default function Home() {
  const [joke, setJoke] = useState<JokeData | null>(null);
  const [system, setSystem] = useState<SystemInfo | null>(null);
  const [isJokeLoading, setIsJokeLoading] = useState<boolean>(false);
  const [isSystemLoading, setIsSystemLoading] = useState<boolean>(true);
  const [jokeError, setJokeError] = useState<string>("");
  const [systemError, setSystemError] = useState<string>("");

  const loadSystemInfo = async (showLoader = false): Promise<void> => {
    try {
      if (showLoader) {
        setIsSystemLoading(true);
      }

      setSystemError("");
      const systemData = await SystemService.getSystemInfo();
      setSystem(systemData);
    } catch (err) {
      console.error(err);
      setSystemError("Failed to load server information");
    } finally {
      if (showLoader) {
        setIsSystemLoading(false);
      }
    }
  };

  useEffect(() => {
    void loadSystemInfo(true);
  }, []);

  const handleGetJoke = async (): Promise<void> => {
    try {
      setIsJokeLoading(true);
      setJokeError("");

      const [jokeData, systemData] = await Promise.all([
        JokeService.getRandomJoke(),
        SystemService.getSystemInfo(),
      ]);

      setJoke(jokeData);
      setSystem(systemData);
    } catch (err) {
      console.error(err);
      setJokeError("Failed to load joke");
    } finally {
      setIsJokeLoading(false);
      setIsSystemLoading(false);
    }
  };

  return (
    <main className="joke-page">
      <div className="joke-page__card">
        <div className="joke-page__header">
          <h1 className="joke-page__title">Dad Joke App</h1>
          <p className="joke-page__subtitle">
            Simple Next.js client + Node.js server
          </p>
        </div>

        <div className="joke-page__content-grid">
          <section className="joke-page__panel joke-page__panel--joke">
            <h2 className="joke-page__panel-title">Fresh Joke</h2>

            <button
              onClick={handleGetJoke}
              disabled={isJokeLoading}
              className="joke-page__button"
            >
              {isJokeLoading ? "Loading..." : "Get Random Joke"}
            </button>

            {jokeError && <p className="joke-page__error">{jokeError}</p>}

            {joke ? (
              <div className="joke-page__joke-box">
                <p className="joke-page__joke-text">{joke.joke}</p>
                <p className="joke-page__meta">
                  Length: {joke.length} characters
                </p>
                <p className="joke-page__meta">Joke ID: {joke.id}</p>
              </div>
            ) : (
              <div className="joke-page__empty-state">
                Click the button to fetch your first joke.
              </div>
            )}
          </section>

          <section className="joke-page__panel joke-page__panel--system">
            <h2 className="joke-page__panel-title">Current Server</h2>

            {isSystemLoading && !system && (
              <p className="joke-page__meta">Loading server details...</p>
            )}

            {systemError && !system && (
              <p className="joke-page__error">{systemError}</p>
            )}

            {system && (
              <div className="joke-page__system-grid">
                <p className="joke-page__kv">
                  <span>Hostname</span>
                  <strong>{system.hostname}</strong>
                </p>
                <p className="joke-page__kv">
                  <span>Platform</span>
                  <strong>
                    {system.platform} ({system.architecture})
                  </strong>
                </p>
                <p className="joke-page__kv">
                  <span>OS</span>
                  <strong>
                    {system.osType} {system.osRelease}
                  </strong>
                </p>
                <p className="joke-page__kv">
                  <span>CPU</span>
                  <strong>{system.cpuModel}</strong>
                </p>
                <p className="joke-page__kv">
                  <span>Cores</span>
                  <strong>{system.cpuCores}</strong>
                </p>
                <p className="joke-page__kv">
                  <span>CPU Avg Speed</span>
                  <strong>{String(system.cpuAverageSpeedMHz)} MHz</strong>
                </p>
                <p className="joke-page__kv">
                  <span>Memory Used</span>
                  <strong>
                    {system.usedMemoryBytes.toLocaleString()} /{" "}
                    {system.totalMemoryBytes.toLocaleString()} bytes
                  </strong>
                </p>
                <p className="joke-page__kv">
                  <span>Memory Free</span>
                  <strong>
                    {system.freeMemoryBytes.toLocaleString()} bytes
                  </strong>
                </p>
                <p className="joke-page__kv">
                  <span>Memory Usage</span>
                  <strong>{String(system.memoryUsagePercent)}%</strong>
                </p>
                <p className="joke-page__kv">
                  <span>Uptime (OS)</span>
                  <strong>{String(system.uptimeSeconds)} sec</strong>
                </p>
                <p className="joke-page__kv">
                  <span>Uptime (Process)</span>
                  <strong>{String(system.processUptimeSeconds)} sec</strong>
                </p>
                <p className="joke-page__kv">
                  <span>Process ID</span>
                  <strong>{system.processId}</strong>
                </p>
                <p className="joke-page__kv joke-page__kv--full">
                  <span>Server Time</span>
                  <strong>
                    {new Date(system.serverTime).toLocaleString()}
                  </strong>
                </p>
              </div>
            )}

            {systemError && system && (
              <p className="joke-page__meta">
                Could not update server info, showing last successful snapshot.
              </p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
