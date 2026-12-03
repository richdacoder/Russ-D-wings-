FROM node:20-alpine

WORKDIR /app/lib

COPY /apps/lib/ .

WORKDIR /app/admin

COPY /apps/admin/package*.json .

RUN npm install

COPY /apps/admin/ .

ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

RUN npm run build

CMD ["npm", "start"]
