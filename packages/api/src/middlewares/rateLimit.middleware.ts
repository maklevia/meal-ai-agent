import { ipKeyGenerator, rateLimit } from "express-rate-limit";
import { env } from "src/config/env";

const windowMs = env.RATE_LIMIT_WINDOW_MS;
const disabled = () => !env.RATE_LIMIT_ENABLED;
const tooManyRequests = {
  error: "Too many requests, please try again later.",
};

/**
 * Layer 1 — whole-app bucket: a single counter shared by every client, so a
 * flood from any source cannot overload a small single-instance server.
 */
export const appLimiter = rateLimit({
  windowMs,
  limit: env.APP_RATE_LIMIT_MAX,
  standardHeaders: true,
  legacyHeaders: true,
  skip: disabled,
  keyGenerator: () => "app-wide",
  message: tooManyRequests,
});

/**
 * Layer 2 — per-IP bucket: one abusive source cannot exhaust the app-wide
 * bucket for everyone else.
 */
export const ipLimiter = rateLimit({
  windowMs,
  limit: env.GLOBAL_RATE_LIMIT_MAX,
  standardHeaders: true,
  legacyHeaders: true,
  skip: disabled,
  message: tooManyRequests,
});

/**
 * Layer 3 — per-user bucket on authenticated routes. Mounted after
 * authMiddleware (see RouteBuilder), so req.user is set; falls back to IP if it
 * is not.
 */
export const userLimiter = rateLimit({
  windowMs,
  limit: env.USER_RATE_LIMIT_MAX,
  standardHeaders: true,
  legacyHeaders: true,
  skip: disabled,
  keyGenerator: (req) =>
    req.user ? `user:${req.user.id}` : ipKeyGenerator(req.ip ?? "unknown"),
  message: tooManyRequests,
});

/**
 * Auth endpoints — per-IP, failed attempts only, longer window.
 */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: env.AUTH_RATE_LIMIT_MAX,
  standardHeaders: true,
  legacyHeaders: true,
  skip: disabled,
  skipSuccessfulRequests: true,
  requestWasSuccessful: (_req, res) => res.statusCode < 400,
  message: {
    error: "Too many authentication attempts, please try again later.",
  },
});
