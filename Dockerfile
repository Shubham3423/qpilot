FROM node:20-alpine AS base
WORKDIR /app
RUN npm install -g pnpm@8.10.0
COPY package.json pnpm-workspace.yaml turbo.json tsconfig.base.json .
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build
CMD ["pnpm", "dev"]
