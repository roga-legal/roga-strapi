# -----------------------------
# Builder: install deps + build
# -----------------------------
FROM node:20-alpine AS builder
ENV CI=1 NODE_ENV=production
WORKDIR /app

RUN apk add --no-cache python3 make g++ libc6-compat

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Deja solo deps runtime, pero CONSERVA los assets que vinieron en node_modules
RUN npm prune --omit=dev

# -----------------------------
# Runner: final image
# -----------------------------
FROM node:20-alpine
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=1337

RUN apk add --no-cache tini
WORKDIR /app

# Copia node_modules ya “pruned” desde builder
COPY --from=builder /app/node_modules ./node_modules

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/dist/config ./config
COPY --from=builder /app/dist/build ./build
COPY --from=builder /app/dist/src ./src
COPY --from=builder /app/public ./public
COPY --from=builder /app/.strapi ./.strapi
COPY --from=builder /app/package.json ./package.json

USER root
RUN mkdir -p /app/database /app/.tmp /app/public/uploads \
  && chown -R node:node /app/database /app/.tmp /app/public

USER node

EXPOSE 1337
ENTRYPOINT ["/sbin/tini","--"]
CMD ["npm","run","start"]
