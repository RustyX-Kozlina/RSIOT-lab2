FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY app.js ./

# Финал
FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app /app

LABEL org.bstu.student.fullname="Александров Владимир Сергеевич" \
      org.bstu.student.id="2157425" \
      org.bstu.group="AS-576" \
      org.bstu.variant="w1" \
      org.bstu.course="RSIOT"

EXPOSE 9081
USER 65532

HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:9081/health', (r) => process.exit(r.statusCode === 200 ? 0 : 1))"

CMD ["node", "app.js"]
