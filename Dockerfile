FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

ENV APP_NAME="Your Name CI/CD App"

EXPOSE 5000

CMD ["npm", "start"]
