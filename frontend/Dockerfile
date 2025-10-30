FROM node:20
WORKDIR /app
COPY package*.json ./
# Force-install all dependencies (including dev)
RUN npm install --include=dev
COPY . .
EXPOSE 3000
CMD ["npm", "start"]