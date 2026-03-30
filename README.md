# Dishh

React + Vite rebuild of the `dishh.html` prototype into a deployable single-page app.

## Supabase setup

Copy [`.env.example`](/Users/nyema/Desktop/Dishh/.env.example) to `.env` and provide:

```bash
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

If those values are missing, the app uses the built-in seed data as a fallback.

### Expected tables

- `recipes`
- `recipe_comments`
- `recipe_reviews`
- `recipe_likes`
- `recipe_saves`
- `profile_follows`
- `stories`
- `explore_collections`
- `trending_recipes`
- `activity_feed`

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
