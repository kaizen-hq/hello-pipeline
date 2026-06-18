FROM oven/bun:1.3-alpine

WORKDIR /app

# Install dependencies first (layer cached unless package.json changes)
COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile

COPY . .

EXPOSE 3000

CMD ["bun", "src/server.ts"]
