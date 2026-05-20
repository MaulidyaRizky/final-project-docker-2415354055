# Tahap 1: Mengunduh dependencies
FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json ./
RUN npm install --only=production

# Tahap 2: Menjalankan aplikasi dengan hasil yang sudah di-optimize
FROM node:18-alpine
WORKDIR /app
# Ambil folder node_modules hasil instalasi dari Tahap 1
COPY --from=builder /app/node_modules ./node_modules
COPY . .

EXPOSE 3000
CMD ["npm", "start"]