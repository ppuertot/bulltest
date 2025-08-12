require('dotenv').config();
const express = require('express');
const redis = require('redis');

const app = express();
const PORT = process.env.PORT || 3000;

const client = redis.createClient({
  url: `redis://${process.env.REDIS_HOST || 'redis'}:${process.env.REDIS_PORT || 6379}`
});

client.on('error', (err) => {
  console.error('Redis Client Error:', err);
});

client.on('connect', () => {
  console.log('Connected to Redis');
});

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Node.js app with Redis running!' });
});

app.get('/redis/set/:key/:value', async (req, res) => {
  try {
    const { key, value } = req.params;
    await client.set(key, value);
    res.json({ success: true, message: `Set ${key} = ${value}` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/redis/get/:key', async (req, res) => {
  try {
    const { key } = req.params;
    const value = await client.get(key);
    res.json({ key, value });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

async function startServer() {
  try {
    await client.connect();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();