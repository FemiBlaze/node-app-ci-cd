FROM node:22-alpine

WORKDIR /app

# Upgrade npm to patched version (fixes glob vulnerability)
RUN npm install -g npm@11.8.0

COPY app/package*.json ./
RUN npm ci --only=production

COPY app/ .
EXPOSE 3000
CMD ["node", "index.js"]

