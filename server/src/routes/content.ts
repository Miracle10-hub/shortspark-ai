import express from 'express';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { checkRateLimit } from '../middleware/rateLimit';
import { query } from '../utils/db';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

const generateContent = async (type: string, input: any) => {
  // Simple keyword-based logic for MVP
  const { topic, duration, niche, platform } = input;
  
  switch (type) {
    case 'hook':
      return `Viral Hook for ${topic}: "The one secret about ${topic} that no one tells you..."`;
    case 'script':
      return `Script for ${topic} (${duration}s):\n00:00 - Intro: Stop scrolling!\n00:05 - The problem with ${topic}...\n00:15 - The solution...\n00:25 - Call to action!`;
    case 'caption':
      return `Unlocking the power of ${topic}! 🚀 #ShortSpark #${topic} #Viral`;
    case 'trending':
      return `Top trending niches in ${topic} right now: 1. Sustainable ${topic}, 2. AI-powered ${topic}, 3. ${topic} for Gen Z.`;
    case 'thumbnails':
      return `Thumbnail Text: "${topic} EXPOSED!" or "STOP doing ${topic}!"`;
    case 'hashtags':
      return `#${topic} #Shorts #TikTokTips #ViralContent #CreatorEconomy`;
    default:
      return 'Generated content';
  }
};

const handleGeneration = async (req: AuthRequest, res: express.Response, type: string) => {
  try {
    const inputData = req.body;
    const output = await generateContent(type, inputData);
    const id = uuidv4();
    const userId = req.user!.id;

    await query(`
      INSERT INTO content_history (id, user_id, type, input_data, output) 
      VALUES ('${id}', '${userId}', '${type}', '${JSON.stringify(inputData)}', '${output.replace(/'/g, "''")}')
    `);

    res.json({ id, type, output });
  } catch (error) {
    console.error(`Generation error (${type}):`, error);
    res.status(500).json({ error: 'Failed to generate content' });
  }
};

router.use(authenticateToken);

router.post('/hooks', checkRateLimit, (req, res) => handleGeneration(req, res, 'hook'));
router.post('/scripts', checkRateLimit, (req, res) => handleGeneration(req, res, 'script'));
router.post('/captions', checkRateLimit, (req, res) => handleGeneration(req, res, 'caption'));
router.post('/trending', checkRateLimit, (req, res) => handleGeneration(req, res, 'trending'));
router.post('/thumbnails', checkRateLimit, (req, res) => handleGeneration(req, res, 'thumbnails'));
router.post('/hashtags', checkRateLimit, (req, res) => handleGeneration(req, res, 'hashtags'));

router.get('/history', async (req: AuthRequest, res) => {
  try {
    const history = await query(`SELECT * FROM content_history WHERE user_id = '${req.user!.id}' ORDER BY created_at DESC`);
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

export default router;
