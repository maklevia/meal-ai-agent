import "reflect-metadata";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DataSource } from "typeorm";
import { SnakeNamingStrategy } from "typeorm-naming-strategies";
import { env } from "src/config/env";
import { User } from "src/modules/user/entities/User.entity";
import { UserPreferences } from "src/modules/user/entities/UserPreferences.entity";
import { Family } from "src/modules/family/entities/Family.entity";
import { Product } from "src/modules/product/entities/Product.entity";
import { ChatThread } from "src/modules/chat/entities/ChatThread.entity";
import { ChatMessage } from "src/modules/chat/entities/ChatMessage.entity";
import { RefreshToken } from "src/modules/auth/entities/RefreshToken.entity";
import { RegistrationInvitation } from "src/modules/auth/entities/RegistrationInvitation.entity";
import { PasswordResetCode } from "src/modules/auth/entities/PasswordResetCode.entity";
import { AgentRun } from "src/modules/agent/entities/AgentRun.entity";
import { AgentStep } from "src/modules/agent/entities/AgentStep.entity";
import { ShoppingListItem } from "src/modules/shoppingList/entities/ShoppingListItem.entity";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: env.DB_HOST,
  port: env.DB_PORT,
  username: env.DB_USERNAME,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  synchronize: env.DB_SYNCHRONIZE,
  logging: env.DB_LOGGING,
  extra: {
    statement_timeout: env.STATEMENT_TIMEOUT,
    idleTimeoutMillis: env.IDLE_TIMEOUT,
    connectionTimeoutMillis: env.CONNECTION_TIMEOUT,
  },
  namingStrategy: new SnakeNamingStrategy(),
  entities: [
    User,
    UserPreferences,
    Family,
    Product,
    ChatThread,
    ChatMessage,
    RefreshToken,
    RegistrationInvitation,
    PasswordResetCode,
    AgentRun,
    AgentStep,
    ShoppingListItem,
  ],
  migrations: [
    path.join(
      fileURLToPath(new URL("./migrations", import.meta.url)),
      "*{.ts,.js}",
    ),
  ],
});
