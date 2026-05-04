import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth';
import { query } from '../utils/db';

export const checkRateLimit = async (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (req.user.plan === 'premium') {
    return next();
  }

  try {
    const today = new Date().toISOString().split('T')[0];
    const history = await query(`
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
  } catch (error) {
    console.error('Rate limit check error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
