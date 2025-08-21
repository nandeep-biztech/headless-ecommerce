# 1. Base image
FROM node:22-alpine AS base

# 2. Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat git openssh-client

# Required for BuildKit SSH forwarding
WORKDIR /app

# Enable SSH forwarding during the build
# Use --ssh flag when building: docker build --ssh default .
RUN mkdir -p ~/.ssh && chmod 700 ~/.ssh

# Copy package configuration and install dependencies
COPY package*.json ./

# Install dependencies with SSH access
RUN --mount=type=ssh npm ci
#RUN npm ci

# 3. Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# COPY .env.example .env
# Copy .env.example as .env only if .env does not exist
RUN [ -f ".env" ] || cp .env.example .env
RUN npm run build

# 4. Production image, copy all the files and run the app
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/next.config.mjs ./
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

EXPOSE 3000
ENV PORT=3000
CMD ["node", "server.js"]