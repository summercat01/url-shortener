import type { RedisClientType } from 'redis';

let client: RedisClientType | null = null;
let connectPromise: Promise<RedisClientType> | null = null;

async function resolveClient() {
  if (!client) {
    const { createClient } = await import('redis');
    client = createClient({
      url: process.env.REDIS_URL || 'redis://localhost:6379'
    });
    client.on('error', (err) => console.error('Redis Error:', err));
  }
  if (!client.isOpen) {
    const pending = connectPromise ??= client
      .connect()
      .then((connected) => {
        console.log('Redis connected');
        return connected;
      })
      .catch((err) => {
        connectPromise = null;
        throw err;
      })
      .finally(() => {
        connectPromise = null;
      });
    await pending;
  }
  return client;
}

export async function getRedis() {
  return resolveClient();
}