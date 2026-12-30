import { HttpError } from './errors.js';

const buckets = new Map();

/**
 * 按玩家地址限流。地址只用 req.ip：信几层代理由 config.trustProxy 定，别处不要自己读请求头。
 *
 * Small in-process limiter for login/register/recovery attempts.
 * One API process is expected for this deployment; if we scale out this should
 * move to Redis so every process sees the same counters.
 */
export function checkRate(req, bucketName, limit, windowSec) {
  const now = Math.floor(Date.now() / 1000);
  const client = req.ip || 'unknown';
  const key = `${bucketName}:${client}`;
  let bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    bucket = { count: 0, resetAt: now + windowSec };
    buckets.set(key, bucket);
  }
  bucket.count += 1;
  if (buckets.size > 5000) {
    for (const [name, entry] of buckets) {
      if (entry.resetAt <= now) buckets.delete(name);
    }
  }
  if (bucket.count > limit) {
    const error = new HttpError(429, '操作太频繁，请稍后重试。');
    error.retryAfter = bucket.resetAt - now;
    throw error;
  }
}
