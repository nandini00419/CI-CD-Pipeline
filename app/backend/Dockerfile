FROM node:22
WORKDIR /app
COPY package*.json ./

RUN npm install
COPY . .

ENV PORT=3000
ENV DB_HOST=mysql-db
ENV DB_USER=root
ENV DB_PASSWORD=123456789
ENV DB_NAME=exam_db

EXPOSE 3000
CMD ["node", "server.js"]
