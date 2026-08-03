FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ARG MONGO_URI=mongodb://localhost:27017/syncore
ENV MONGO_URI=${MONGO_URI}
CMD ["node", "src/index.js"]
EXPOSE 3001