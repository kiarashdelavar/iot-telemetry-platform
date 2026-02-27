# 1. Start with a Node.js environment
FROM node:18-alpine

# 2. Set the working directory
WORKDIR /app

# 3. Copy our package files first (for faster installation)
COPY package.json package-lock.json ./

# 4. Install our UI tools and 3D libraries
RUN npm install

# 5. Copy the rest of our frontend code
COPY . .

# 6. Build the Next.js project for production
RUN npm run build

# 7. Expose the frontend port
EXPOSE 3000

# 8. Start the Next.js server
CMD ["npm", "start"]