import { rateLimit } from "express-rate-limit";
const aiRateLimiter = rateLimit({
    // Time limit: 1 minute
    windowMs: 1 * 60 * 1000,
    //Allow only 5 requests
    limit:5,

    standardHeaders: true,
    //Disable old headers
    legacyHeaders: false,
    //Message after reaching the limit
    message: {
        success: false,
        message: "Too many AI requests.Please try again"
    }
});
export default aiRateLimiter;