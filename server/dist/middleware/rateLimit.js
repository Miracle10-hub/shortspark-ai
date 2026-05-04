"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkRateLimit = void 0;
const db_1 = require("../utils/db");
const checkRateLimit = async (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    if (req.user.plan === 'premium') {
        return next();
    }
    try {
        const today = new Date().toISOString().split('T')[0];
        const history = await (0, db_1.query)(`
      SELECT COUNT(*) as count 
      FROM content_history 
      WHERE user_id = '${req.user.id}' 
      AND created_at >= '${today} 00:00:00'
    `);
        const count = history[0]?.count || 0;
        if (count >= 5) {
            return res.status(429).json({
                error: 'Daily limit reached',
                message: 'Free plan is limited to 5 generations per day. Upgrade to Premium for unlimited access!'
            });
        }
        next();
    }
    catch (error) {
        console.error('Rate limit check error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.checkRateLimit = checkRateLimit;
