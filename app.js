const express = require('express');
const redis = require('redis');

const PORT = process.env.PORT || 9081;
const STU_ID = process.env.STU_ID || '12345';
const STU_GROUP = process.env.STU_GROUP || 'group';
const STU_VARIANT = process.env.STU_VARIANT || 'w1';
const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';

// Обязательный лог при старте
console.log(`[START] Студент: ${STU_ID}, Группа: ${STU_GROUP}, Вариант: ${STU_VARIANT}`);

const app = express();

// Подключение к Redis с нужным префиксом ключей
const redisClient = redis.createClient({
    url: REDIS_URL,
    prefix: `stu:${STU_ID}:${STU_VARIANT}:`
});

redisClient.on('error', (err) => console.log('[REDIS ERROR]', err));
redisClient.connect().then(() => console.log('[REDIS] Успешно подключено'));

// Лог запросов
app.use((req, res, next) => {
    console.log(`[REQ] ${req.method} ${req.url}`);
    next();
});

app.get('/', async (req, res) => {
    try {
        const visits = await redisClient.incr('visits');
        res.json({ message: "Hello", visits });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Роут для HEALTHCHECK
app.get('/health', async (req, res) => {
    try {
        await redisClient.ping();
        res.status(200).send('OK');
    } catch (err) {
        res.status(503).send('DOWN');
    }
});

const server = app.listen(PORT, () => {
    console.log(`[SERVER] Запущен на порту ${PORT}`);
});

// Плавное завершение (Graceful Shutdown)
process.on('SIGTERM', () => {
    console.log('[SHUTDOWN] Получен SIGTERM. Закрываем сервер...');
    server.close(async () => {
        console.log('[SHUTDOWN] Сервер закрыт.');
        await redisClient.quit();
        console.log('[SHUTDOWN] Redis закрыт. Выход.');
        process.exit(0);
    });
});
