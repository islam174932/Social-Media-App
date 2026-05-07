import { getCache, setCache, deleteCache } from "./redis.provider"

export const cacheOrFetch = async <T>(
  key: string,
  fetchFn: () => Promise<T>,
  ttl = 300
): Promise<T> => {
  const cached = await getCache<T>(key)
  if (cached) return cached

  const fresh = await fetchFn()
  await setCache(key, fresh, ttl)
  return fresh
}

export const invalidateCache = async (key: string) => {
  await deleteCache(key)
}
