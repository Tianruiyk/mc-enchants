# Build stage — compiles Tailwind CSS
FROM node:20-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY tailwind.config.js tailwind.css ./
COPY public ./public
RUN npm run build

# Runtime stage — production deps only
FROM node:20-slim
ENV NODE_ENV=production
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY server ./server
COPY data ./data
COPY --from=build /app/public ./public
EXPOSE 3000
USER node
ENV DATA_DIR=/data
CMD ["node", "server/index.js"]
