# --- build stage ---
FROM node:20-slim AS build
WORKDIR /app

COPY package*.json ./
# If you have package-lock.json, keep this line; otherwise replace with: RUN npm install
RUN npm ci

COPY . .
RUN npm run build    # produces .next

# --- runtime stage ---
FROM node:20-slim
WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=8080
ENV NODE_OPTIONS=--dns-result-order=ipv4first

# Copy app
COPY --from=build /app ./
# Trim dev deps for runtime
RUN npm prune --omit=dev

EXPOSE 8080
CMD ["npm", "start"]   # next start
