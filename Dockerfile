# Sử dụng Node.js LTS
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Expose port
EXPOSE 5000

# Run migrations trước khi start (optional)
# CMD ["sh", "-c", "npx sequelize-cli db:migrate && node src/server.js"]

# Start application
CMD ["node", "server.js"]