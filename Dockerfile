# 1. Base image
FROM mcr.microsoft.com/playwright:v1.42.1-jammy

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy rest of the project
COPY . .

# Create directories for reports  
RUN mkdir -p /app/html-report /app/playwright-report

# Run Playwright tests
CMD ["npm", "run", "test:high"]