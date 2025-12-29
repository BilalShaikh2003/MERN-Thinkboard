import { ratelimit } from '../config/upstash.js';


const ratelimiter = async (req, res, next) => {
    try {
        const {success} = await ratelimit.limit("MY-UNIQUE-IDENTIFIER");
        
        if (!success) {
            return res.status(429).json({
                 message: 'Too many requests, please try again later.' });
        }
        next();
    } catch (error) {
        console.error('Rate limiting error:', error);
        res.status(500).json({ message: 'Server error' });
        next(error);
    }
};

export default ratelimiter;