import dotenv from 'dotenv';
dotenv.config();

import {Ratelimit} from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
// const { Ratelimit } = pkg;


const redis = Redis.fromEnv();

export const ratelimit = new Ratelimit({
    // Create a new rate limiter, that allows 5 requests per 1 minute
  redis,
  limiter: Ratelimit.slidingWindow(10, '30 s'),
  analytics: true,
});




export default ratelimit;