/**
 * Redis Cache for Embeddings
 * Caches embedding vectors to reduce API calls and improve performance
 */

import Redis from 'ioredis';
import crypto from 'crypto';

// Redis client instance
let redis: Redis | null = null;

// Configuration
const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
const CACHE_TTL = 60 * 60 * 24 * 7; // 7 days in seconds
const CACHE_PREFIX = 'embedding:';

/**
 * Initialize Redis connection
 */
export function initializeRedisCache() {
  if (redis) return redis;

  try {
    redis = new Redis(REDIS_URL, {
      maxRetriesPerRequest: 3,
      enableReadyCheck: true,
      lazyConnect: true,
    });

    redis.on('connect', () => {
      console.log('[Redis] Connected successfully');
    });

    redis.on('error', (err) => {
      console.error('[Redis] Connection error:', err.message);
      // Don't crash the app if Redis is unavailable
      redis = null;
    });

    redis.on('close', () => {
      console.log('[Redis] Connection closed');
    });

    // Connect
    redis.connect().catch((err) => {
      console.error('[Redis] Failed to connect:', err.message);
      redis = null;
    });

    return redis;
  } catch (error) {
    console.error('[Redis] Initialization error:', error);
    return null;
  }
}

/**
 * Generate cache key from text
 * Uses SHA-256 hash for consistent, secure keys
 */
function generateCacheKey(text: string, model: string = 'default'): string {
  const hash = crypto
    .createHash('sha256')
    .update(`${model}:${text}`)
    .digest('hex');
  return `${CACHE_PREFIX}${hash}`;
}

/**
 * Get cached embedding
 *
 * @param text - Text to get embedding for
 * @param model - Model name (for cache separation)
 * @returns Cached embedding vector or null if not found
 */
export async function getCachedEmbedding(
  text: string,
  model: string = 'default'
): Promise<number[] | null> {
  if (!redis) {
    console.warn('[Redis] Cache not available, skipping lookup');
    return null;
  }

  try {
    const key = generateCacheKey(text, model);
    const cached = await redis.get(key);

    if (!cached) {
      return null;
    }

    const embedding = JSON.parse(cached) as number[];
    console.log(`[Redis] Cache HIT for text (${text.substring(0, 50)}...)`);
    return embedding;
  } catch (error) {
    console.error('[Redis] Error getting cached embedding:', error);
    return null;
  }
}

/**
 * Cache an embedding vector
 *
 * @param text - Text that was embedded
 * @param embedding - The embedding vector
 * @param model - Model name
 * @param ttl - Time to live in seconds (default: 7 days)
 */
export async function cacheEmbedding(
  text: string,
  embedding: number[],
  model: string = 'default',
  ttl: number = CACHE_TTL
): Promise<void> {
  if (!redis) {
    console.warn('[Redis] Cache not available, skipping cache write');
    return;
  }

  try {
    const key = generateCacheKey(text, model);
    const value = JSON.stringify(embedding);

    await redis.setex(key, ttl, value);
    console.log(`[Redis] Cached embedding for text (${text.substring(0, 50)}...)`);
  } catch (error) {
    console.error('[Redis] Error caching embedding:', error);
    // Don't throw - caching failure shouldn't break the app
  }
}

/**
 * Get multiple cached embeddings
 *
 * @param texts - Array of texts to get embeddings for
 * @param model - Model name
 * @returns Map of text -> embedding (only for cache hits)
 */
export async function getCachedEmbeddingsBatch(
  texts: string[],
  model: string = 'default'
): Promise<Map<string, number[]>> {
  const results = new Map<string, number[]>();

  if (!redis) {
    console.warn('[Redis] Cache not available, skipping batch lookup');
    return results;
  }

  try {
    // Generate all keys
    const keys = texts.map((text) => generateCacheKey(text, model));

    // Get all values in single round-trip
    const values = await redis.mget(...keys);

    // Parse results
    texts.forEach((text, index) => {
      const value = values[index];
      if (value) {
        try {
          const embedding = JSON.parse(value) as number[];
          results.set(text, embedding);
        } catch (err) {
          console.error(`[Redis] Error parsing cached embedding for text ${index}:`, err);
        }
      }
    });

    console.log(`[Redis] Batch lookup: ${results.size}/${texts.length} cache hits`);
    return results;
  } catch (error) {
    console.error('[Redis] Error in batch lookup:', error);
    return results;
  }
}

/**
 * Cache multiple embeddings
 *
 * @param embeddings - Map of text -> embedding
 * @param model - Model name
 * @param ttl - Time to live in seconds
 */
export async function cacheEmbeddingsBatch(
  embeddings: Map<string, number[]>,
  model: string = 'default',
  ttl: number = CACHE_TTL
): Promise<void> {
  if (!redis) {
    console.warn('[Redis] Cache not available, skipping batch cache write');
    return;
  }

  if (embeddings.size === 0) return;

  try {
    // Use pipeline for efficient batch writes
    const pipeline = redis.pipeline();

    for (const [text, embedding] of embeddings.entries()) {
      const key = generateCacheKey(text, model);
      const value = JSON.stringify(embedding);
      pipeline.setex(key, ttl, value);
    }

    await pipeline.exec();
    console.log(`[Redis] Cached ${embeddings.size} embeddings in batch`);
  } catch (error) {
    console.error('[Redis] Error caching batch embeddings:', error);
  }
}

/**
 * Clear all embedding cache
 * WARNING: Use with caution in production
 */
export async function clearEmbeddingCache(): Promise<void> {
  if (!redis) {
    console.warn('[Redis] Cache not available');
    return;
  }

  try {
    const keys = await redis.keys(`${CACHE_PREFIX}*`);
    if (keys.length > 0) {
      await redis.del(...keys);
      console.log(`[Redis] Cleared ${keys.length} cached embeddings`);
    } else {
      console.log('[Redis] No cached embeddings to clear');
    }
  } catch (error) {
    console.error('[Redis] Error clearing cache:', error);
  }
}

/**
 * Get cache statistics
 */
export async function getCacheStats(): Promise<{
  connected: boolean;
  totalKeys: number;
  memoryUsed: string;
  hits?: number;
  misses?: number;
}> {
  if (!redis) {
    return {
      connected: false,
      totalKeys: 0,
      memoryUsed: '0B',
    };
  }

  try {
    const info = await redis.info('stats');
    const memory = await redis.info('memory');

    // Parse info strings
    const statsMatch = info.match(/keyspace_hits:(\d+)/);
    const missesMatch = info.match(/keyspace_misses:(\d+)/);
    const memoryMatch = memory.match(/used_memory_human:(\S+)/);

    const keys = await redis.keys(`${CACHE_PREFIX}*`);

    return {
      connected: true,
      totalKeys: keys.length,
      memoryUsed: memoryMatch?.[1] || '0B',
      hits: statsMatch ? parseInt(statsMatch[1]) : undefined,
      misses: missesMatch ? parseInt(missesMatch[1]) : undefined,
    };
  } catch (error) {
    console.error('[Redis] Error getting cache stats:', error);
    return {
      connected: false,
      totalKeys: 0,
      memoryUsed: '0B',
    };
  }
}

/**
 * Close Redis connection
 */
export async function closeRedisCache(): Promise<void> {
  if (redis) {
    await redis.quit();
    redis = null;
    console.log('[Redis] Connection closed');
  }
}

// Initialize on module load (can be disabled by not setting REDIS_URL)
if (process.env.REDIS_URL || process.env.NODE_ENV === 'production') {
  initializeRedisCache();
}
