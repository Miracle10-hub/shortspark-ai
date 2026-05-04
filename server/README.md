# ShortSpark AI Backend

Express + TypeScript backend for ShortSpark AI.

## Features
- JWT Authentication (Signup/Login/Logout)
- Content Generation Endpoints (Hooks, Scripts, Captions, Trending, Thumbnails, Hashtags)
- Rate Limiting (5 generations/day for free plan)
- Stripe Payment Integration (Subscription management)
- Content Calendar API
- SQLite Database via Turso (team-db)

## Tech Stack
- Node.js
- Express
- TypeScript
- JWT
- bcryptjs
- Stripe SDK
- team-db CLI for Turso

## Getting Started
1. Install dependencies: `npm install`
2. Build the project: `npm run build`
3. Start the server: `npm start`
4. For development: `npm run dev`

## API Documentation
### Auth
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### Content
- `POST /api/content/hooks` - Generate viral hooks
- `POST /api/content/scripts` - Generate video scripts
- `POST /api/content/captions` - Generate captions
- `POST /api/content/trending` - Find trending niches
- `POST /api/content/thumbnails` - Generate thumbnail text
- `POST /api/content/hashtags` - Generate hashtags
- `GET /api/content/history` - Get user generation history

### Billing
- `POST /api/billing/create-checkout-session` - Create Stripe checkout session
- `POST /api/billing/webhook` - Stripe webhook for subscription events
- `GET /api/billing/subscription` - Get current plan status

### Calendar
- `GET /api/calendar` - Get all calendar events
- `POST /api/calendar` - Create a new calendar event
- `DELETE /api/calendar/:id` - Delete an event
