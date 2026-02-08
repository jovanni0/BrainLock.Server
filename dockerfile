FROM node:22-alpine

# install git for BLMX dependency
RUN apk add --no-cache git

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .

# ensure the storage directory exists for the quizzes
RUN mkdir -p storage

EXPOSE 9173

CMD ["npm", "run", "deploy"]