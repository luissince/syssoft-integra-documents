# 1 - Etapa de construcción
FROM node:20-bookworm-slim AS builder

WORKDIR /app

# Copiar dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm ci

# Copiar código
COPY . .

# Compilar
RUN npm run build

# Preparar dependencias de producción
RUN npm prune --omit=dev

# 2 - Etapa de producción
FROM node:20-bookworm-slim AS runner


WORKDIR /app

ENV NODE_ENV=production
ENV PORT=80
ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright

# Copiar dependencias de producción
COPY --from=builder --chown=node:node /app/node_modules ./node_modules

# Instalar Chromium y sus dependencias del sistema
RUN npx playwright install --with-deps chromium

# Permisos para el usuario node
RUN chmod -R 755 /ms-playwright

COPY --from=builder --chown=node:node /app/dist ./dist
COPY --from=builder --chown=node:node /app/package.json ./package.json
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/views ./views

# Ejecutar sin privilegios
USER node

EXPOSE 80

# CMD ["node", "dist/main.js"]
