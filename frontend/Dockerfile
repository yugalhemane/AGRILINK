# Multi-stage build for Next.js frontend
FROM node:18-alpine AS frontend-builder

WORKDIR /app

# Copy package files
COPY project/package*.json ./
RUN npm ci

# Copy source files
COPY project/ ./

# Build Next.js app
RUN npm run build

# Production stage for frontend
FROM node:18-alpine AS frontend

WORKDIR /app

ENV NODE_ENV=production

COPY --from=frontend-builder /app/.next ./.next
COPY --from=frontend-builder /app/public ./public
COPY --from=frontend-builder /app/package*.json ./
COPY --from=frontend-builder /app/next.config.js ./
COPY --from=frontend-builder /app/tsconfig.json ./

RUN npm ci --only=production

EXPOSE 3000

CMD ["npm", "start"]

