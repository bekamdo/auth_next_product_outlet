FROM node:22
WORKDIR /app

# Copy package.json and lock file from project root (not ../)
COPY ../package*.json ./

RUN npm install

# Copy all source code from project root into /app
COPY .. .

EXPOSE 5000
CMD ["npm", "run", "dev"]