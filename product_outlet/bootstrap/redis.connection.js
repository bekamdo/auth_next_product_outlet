import { createClient } from 'redis'
import dotenv from 'dotenv'

dotenv.config()

// Set environment (default to development)
const env = process.env.NODE_ENV || 'development'

// Create Redis URL from environment variables
let redisUrl = process.env.REDIS_URL

if (!redisUrl) {
  const host = process.env.REDIS_HOST || 'localhost'
  const port = process.env.REDIS_PORT || 6379
  const password = process.env.REDIS_PASSWORD
  redisUrl = password
    ? `redis://:${password}@${host}:${port}`
    : `redis://${host}:${port}`
}

// Create Redis client
const redisClient = createClient({
  url: redisUrl,
})

redisClient.on('error', (err) => {
  console.error('❌ Redis Client Error:', err)
})

redisClient.on('connect', () => {
  console.log('✅ Redis connected')
})

await redisClient.connect()

export default redisClient
