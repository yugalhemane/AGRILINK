# Multi-stage build for Express backend
FROM node:18-alpine AS backend-builder

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci

# Copy source files
COPY . .

# Build TypeScript
RUN npm run build

# Production stage for backend
FROM node:18-alpine AS backend

WORKDIR /app

ENV NODE_ENV=production

COPY --from=backend-builder /app/dist ./dist
COPY --from=backend-builder /app/package*.json ./

RUN npm ci --only=production

EXPOSE 4000

CMD ["npm", "start"]

