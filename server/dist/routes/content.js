"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = require("../middleware/auth");
const rateLimit_1 = require("../middleware/rateLimit");
const db_1 = require("../utils/db");
const uuid_1 = require("uuid");
const router = express_1.default.Router();
const generateContent = async (type, input) => {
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
const handleGeneration = async (req, res, type) => {
    try {
        const inputData = req.body;
        const output = await generateContent(type, inputData);
        const id = (0, uuid_1.v4)();
        const userId = req.user.id;
        await (0, db_1.query)(`
      INSERT INTO content_history (id, user_id, type, input_data, output) 
      VALUES ('${id}', '${userId}', '${type}', '${JSON.stringify(inputData)}', '${output.replace(/'/g, "''")}')
    `);
        res.json({ id, type, output });
    }
    catch (error) {
        console.error(`Generation error (${type}):`, error);
        res.status(500).json({ error: 'Failed to generate content' });
    }
};
router.use(auth_1.authenticateToken);
router.post('/hooks', rateLimit_1.checkRateLimit, (req, res) => handleGeneration(req, res, 'hook'));
router.post('/scripts', rateLimit_1.checkRateLimit, (req, res) => handleGeneration(req, res, 'script'));
router.post('/captions', rateLimit_1.checkRateLimit, (req, res) => handleGeneration(req, res, 'caption'));
router.post('/trending', rateLimit_1.checkRateLimit, (req, res) => handleGeneration(req, res, 'trending'));
router.post('/thumbnails', rateLimit_1.checkRateLimit, (req, res) => handleGeneration(req, res, 'thumbnails'));
router.post('/hashtags', rateLimit_1.checkRateLimit, (req, res) => handleGeneration(req, res, 'hashtags'));
router.get('/history', async (req, res) => {
    try {
        const history = await (0, db_1.query)(`SELECT * FROM content_history WHERE user_id = '${req.user.id}' ORDER BY created_at DESC`);
        res.json(history);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch history' });
    }
});
exports.default = router;
