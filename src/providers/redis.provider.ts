import redis from "../config/redis.config"

export const setCache = async (key: string, value: unknown, ttl?: number) => {
  const data = JSON.stringify(value)
  if (ttl) {
    await redis.set(key, data, "EX", ttl)
  } else {
    await redis.set(key, data)
  }
}

export const getCache = async <T>(key: string): Promise<T | null> => {
  const data = await redis.get(key)
  if (!data) return null
  return JSON.parse(data) as T
}

export const deleteCache = async (key: string) => {
  await redis.del(key)
}

export const existsCache = async (key: string): Promise<boolean> => {
  const result = await redis.exists(key)
  return result === 1
}
