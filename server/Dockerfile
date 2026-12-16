FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY server/ ./
RUN npm install --omit=dev
EXPOSE 8787
CMD ["node", "server.js"]
