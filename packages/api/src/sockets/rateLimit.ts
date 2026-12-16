import { env } from "src/config/env";
import { AppSocket } from "src/sockets/typedefs";

type WindowEntry = { count: number; resetAt: number };

/**
 * Per-IP fixed-window limiter for socket.io handshakes. HTTP rate limiters do
 * not see websocket upgrades, so connection/auth attempts are capped here to
 * close the brute-force gap on directly exposed servers.
 */
export class SocketHandshakeLimiter {
  private readonly hits = new Map<string, WindowEntry>();
  private readonly timer: NodeJS.Timeout;

  constructor() {
    this.timer = setInterval(
      () => this.prune(),
      env.SOCKET_RATE_LIMIT_WINDOW_MS,
    );
    this.timer.unref?.();
  }

  handle = (socket: AppSocket, next: (err?: Error) => void): void => {
    if (!env.RATE_LIMIT_ENABLED) {
      next();
      return;
    }

    const key = socket.handshake.address ?? "unknown";
    const now = Date.now();
    let entry = this.hits.get(key);
    if (!entry || now >= entry.resetAt) {
      entry = { count: 0, resetAt: now + env.SOCKET_RATE_LIMIT_WINDOW_MS };
      this.hits.set(key, entry);
    }
    entry.count += 1;

    if (entry.count > env.SOCKET_RATE_LIMIT_MAX) {
      next(new Error("Too many connection attempts, please try again later."));
      return;
    }
    next();
  };

  private prune(): void {
    const now = Date.now();
    for (const [key, entry] of this.hits) {
      if (now >= entry.resetAt) {
        this.hits.delete(key);
      }
    }
  }
}
