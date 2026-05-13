FROM node:18-alpine as base
WORKDIR /app
COPY package.json .
 
FROM base as dependencies
RUN npm install --production
 
########## RELEASE ##########
FROM base as release
COPY --from=dependencies /app/node_modules node_modules
COPY . .
 
LABEL "com.datadoghq.ad.logs"='[{"source": "nodejs", "service": "weather"}]'
 
EXPOSE 5000
CMD ["node", "-r", "dotenv/config", "src/server.js"]
 
########## TEST ##########
FROM dependencies as test
COPY . .
RUN npm install --development