# CookSmart AI

AI-powered meal planner built for PromptWars Hackathon.

## Tech Stack

- React 19 + Vite
- Tailwind CSS 4
- Framer Motion
- Lucide React
- React Router
- Vercel Serverless Functions
- OpenRouter API (DeepSeek)

## Local Development

1. Install dependencies:
   ```
   npm install
   ```

2. Copy environment variables:
   ```
   cp .env.example .env
   ```

3. Add your OpenRouter API key to `.env`:
   ```
   OPENROUTER_API_KEY=sk-or-v1-your-key-here
   OPENROUTER_MODEL=deepseek/deepseek-chat-v3-0324
   ```

4. Start development server:
   ```
   npm run dev
   ```

## Local with Vercel Functions

To test serverless functions locally:

```
npm i -g vercel
vercel dev
```

## Deploy to Vercel

```
vercel
```

Add environment variables in Vercel dashboard:
- `OPENROUTER_API_KEY`
- `OPENROUTER_MODEL` (optional, defaults to deepseek/deepseek-chat-v3-0324)

## Features

- Login with name/email (localStorage)
- Meal preference form with full validation
- AI-generated meal plans via OpenRouter
- Breakfast, Lunch, Dinner suggestions
- Grocery list with interactive checkboxes
- Ingredient substitutions
- Budget analysis
- Cooking timeline
- Healthy tips
- Premium glassmorphism dark UI
- Responsive design

## Project Structure

```
cooksmart-ai/
├── api/
│   ├── generate-plan.js        # Vercel serverless function
│   └── lib/
│       ├── prompt-builder.js   # System/user prompt construction
│       ├── ai-service.js       # OpenRouter API client
│       ├── validation.js       # Input validation
│       └── response-parser.js  # JSON response sanitization
├── src/
│   ├── context/
│   │   └── AuthContext.jsx     # Auth state management
│   ├── pages/
│   │   ├── Login.jsx           # Login page
│   │   ├── Dashboard.jsx       # Main dashboard
│   │   ├── MealForm.jsx        # Meal preference form
│   │   └── Results.jsx         # AI results display
│   ├── components/
│   │   ├── Layout.jsx          # App shell with nav
│   │   ├── ProtectedRoute.jsx  # Auth guard
│   │   └── LoadingSpinner.jsx  # Loading animation
│   ├── App.jsx                 # Route configuration
│   ├── main.jsx                # Entry point
│   └── index.css               # Tailwind + custom styles
├── .env.example
├── vercel.json
├── package.json
└── vite.config.js
```
