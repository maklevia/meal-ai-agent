import express from "express";
import cookieParser from "cookie-parser";
import { env } from "src/config/env";
import { errorMiddleware } from "src/middlewares/error.middleware";
import { appLimiter, authLimiter, ipLimiter } from "src/middlewares/rateLimit.middleware";
import { authRouter } from "src/modules/auth/Auth.routes";
import { chatRouter } from "src/modules/chat/Chat.routes";
import { healthRouter } from "src/routes/Health.routes";
import { familyRouter } from "src/modules/family/Family.routes";
import { productRouter } from "src/modules/product/Product.routes";
import { shoppingListRouter } from "src/modules/shoppingList/ShoppingList.routes";

export function createApp() {
  const app = express();

  app.set("trust proxy", 1);

  app.use(express.json());

  app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", env.CLIENT_ORIGIN);
    res.setHeader(
      "Access-Control-Allow-Methods",
      "GET,POST,PUT,PATCH,DELETE,OPTIONS",
    );
    res.setHeader(
      "Access-Control-Allow-Headers",
      "Content-Type, Authorization",
    );
    if (req.method === "OPTIONS") {
      res.sendStatus(204);
      return;
    }
    next();
  });
  app.use(cookieParser());

  // /health stays unthrottled so container healthchecks keep working.
  app.use("/health", healthRouter);

  // Rate limit layers, outermost first: whole-app bucket, then per-IP
  // (plus per-IP auth limiter on /auth), then per-user inside auth routes.
  app.use(appLimiter);
  app.use("/auth", authLimiter, authRouter);

  app.use(ipLimiter);
  app.use("/family", familyRouter);
  app.use("/products", productRouter);
  app.use("/chat", chatRouter);
  app.use("/shopping-list", shoppingListRouter)

  app.use(errorMiddleware);

  return app;
}
