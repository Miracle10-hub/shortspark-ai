"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = require("../middleware/auth");
const db_1 = require("../utils/db");
const uuid_1 = require("uuid");
const router = express_1.default.Router();
router.use(auth_1.authenticateToken);
router.get('/', async (req, res) => {
    try {
        const events = await (0, db_1.query)(`SELECT * FROM calendar_events WHERE user_id = '${req.user.id}' ORDER BY scheduled_at ASC`);
        res.json(events);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch calendar events' });
    }
});
router.post('/', async (req, res) => {
    try {
        const { title, content_id, platform, scheduled_at } = req.body;
        const id = (0, uuid_1.v4)();
        const userId = req.user.id;
        await (0, db_1.query)(`
      INSERT INTO calendar_events (id, user_id, title, content_id, platform, scheduled_at)
      VALUES ('${id}', '${userId}', '${title}', ${content_id ? `'${content_id}'` : 'NULL'}, '${platform}', '${scheduled_at}')
    `);
        res.status(201).json({ id, title, content_id, platform, scheduled_at });
    }
    catch (error) {
        console.error('Calendar creation error:', error);
        res.status(500).json({ error: 'Failed to create calendar event' });
    }
});
router.delete('/:id', async (req, res) => {
    try {
        await (0, db_1.query)(`DELETE FROM calendar_events WHERE id = '${req.params.id}' AND user_id = '${req.user.id}'`);
        res.json({ message: 'Event deleted' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete calendar event' });
    }
});
exports.default = router;
