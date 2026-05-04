"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const stripe_1 = __importDefault(require("stripe"));
const auth_1 = require("../middleware/auth");
const db_1 = require("../utils/db");
const router = express_1.default.Router();
const stripe = new stripe_1.default(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
    apiVersion: '2023-10-16',
});
router.post('/create-checkout-session', auth_1.authenticateToken, async (req, res) => {
    try {
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price: process.env.STRIPE_PREMIUM_PRICE_ID || 'price_placeholder',
                    quantity: 1,
                },
            ],
            mode: 'subscription',
            success_url: `${process.env.FRONTEND_URL}/dashboard?success=true`,
            cancel_url: `${process.env.FRONTEND_URL}/pricing?canceled=true`,
            customer_email: req.user.email,
            metadata: {
                userId: req.user.id,
            },
        });
        res.json({ url: session.url });
    }
    catch (error) {
        console.error('Stripe session error:', error);
        res.status(500).json({ error: 'Failed to create checkout session' });
    }
});
router.post('/webhook', express_1.default.raw({ type: 'application/json' }), async (req, res) => {
    const sig = req.headers['stripe-signature'];
    let event;
    try {
        event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET || '');
    }
    catch (err) {
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }
    if (event.type === 'checkout.session.completed') {
        const session = event.data.object;
        const userId = session.metadata?.userId;
        const stripeCustomerId = session.customer;
        if (userId) {
            await (0, db_1.query)(`UPDATE users SET plan = 'premium', stripe_customer_id = '${stripeCustomerId}' WHERE id = '${userId}'`);
        }
    }
    res.json({ received: true });
});
router.get('/subscription', auth_1.authenticateToken, async (req, res) => {
    try {
        const users = await (0, db_1.query)(`SELECT plan FROM users WHERE id = '${req.user.id}'`);
        res.json({ plan: users[0]?.plan || 'free' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch subscription' });
    }
});
exports.default = router;
