# ---- Stage 0: Development (hot reload via tsx watch) ----
FROM node:22-alpine AS dev
WORKDIR /app

# Copy workspace root files needed for npm workspaces
COPY package.json package-lock.json tsconfig.base.json ./
COPY packages/api/package.json packages/api/
COPY packages/contracts/package.json packages/contracts/

# Install all dependencies (including dev: tsx, typescript)
RUN npm ci --workspace=@meal/api --workspace=@meal/contracts

# Build contracts first: the api resolves @meal/contracts from its dist
COPY packages/contracts/ packages/contracts/
RUN npm run build --workspace=@meal/contracts

# Copy API source (overlaid by a bind mount in docker-compose.dev.yml)
COPY packages/api/ packages/api/

WORKDIR /app/packages/api
CMD ["npm", "run", "dev"]


# ---- Stage 1: Build ----
FROM node:22-alpine AS builder
WORKDIR /app

# Copy workspace root files needed for npm workspaces
COPY package.json package-lock.json tsconfig.base.json ./
COPY packages/api/package.json packages/api/
COPY packages/contracts/package.json packages/contracts/

# Install all dependencies (including dev for building)
RUN npm ci --workspace=@meal/api --workspace=@meal/contracts

# Build contracts first: the api typecheck and runtime resolve @meal/contracts
COPY packages/contracts/ packages/contracts/
RUN npm run build --workspace=@meal/contracts

# Copy API source code
COPY packages/api/ packages/api/

# Type-check with tsc, then bundle with esbuild (handles path aliases + extensionless imports)
RUN npm run build --workspace=@meal/api


# ---- Stage 2: Production ----
FROM node:22-alpine AS runner
WORKDIR /app

ARG API_PORT
ARG NODE_ENV

# Copy workspace root package files
COPY package.json package-lock.json ./
COPY packages/api/package.json packages/api/
COPY packages/contracts/package.json packages/contracts/

# Install production-only dependencies
RUN npm ci --workspace=@meal/api --workspace=@meal/contracts --omit=dev

# Copy compiled output from builder
COPY --from=builder /app/packages/contracts/dist packages/contracts/dist
COPY --from=builder /app/packages/api/dist packages/api/dist

# Documentation only — the actual listening port comes from the API_PORT env var
EXPOSE ${API_PORT}

# Container-internal healthcheck; API_PORT is expanded at runtime by the shell
HEALTHCHECK --interval=10s --timeout=3s --start-period=15s --retries=5 \
  CMD wget -qO- "http://127.0.0.1:${API_PORT}/health" || exit 1

CMD ["node", "packages/api/dist/index.js"]
