# Postcard

"Hello from the edge": a postcard that a server makes for each visitor. It shows where you are, which region served you, the local weather, and which deploy is live. There is no database.

Built with Next.js and meant to run on AWS Amplify.

## Run it on your computer

Unzip into a new folder first (the zip has no wrapping folder). You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

On your computer the postcard says "from the edge" and skips the weather line. Your location comes from headers that Amplify's CDN adds, so it only appears once the app is deployed.

## Deploy it to Amplify

Amplify Gen 3 is in private preview, so you need access to it first. Running it on your computer needs nothing but Node.

```bash
npm install -g @omega/cli     # the amplifygen3 command, if you don't have it yet
amplifygen3 deploy            # builds on Amplify and prints your preview URL
```

The first deploy creates an app named `suggested-starter-postcard`. To pick your own name, change `name` in `amplify.jsonc` before you deploy. The nav bar shows that name.

When the preview looks right, publish it with `amplifygen3 deploy -e production`.

## Make it yours

Two settings change what the page says. Set them per environment, then redeploy.

```bash
amplifygen3 var set APP_ENV preview -e preview
amplifygen3 var set APP_ENV production -e production
amplifygen3 var set GREETING Howdy -e preview
```

- `APP_ENV` turns on the stamp that says PREVIEW or LIVE · PRODUCTION. Without it the stamp says `APP_ENV not set`.
- `GREETING` replaces the word "Hello" in the headline.

Open a pull request that changes a color in `lib/tiles.js` to get a preview URL of its own.

## About the weather

The server asks [Open-Meteo](https://open-meteo.com) for the weather at your approximate location, and caches the answer for 10 minutes. If the call fails, the weather line is hidden.

Open-Meteo's free API is for non-commercial use. For anything commercial, use their paid plan or switch to another provider in `lib/weather.js`.

## What's inside

| Path | What it does |
|---|---|
| `app/page.jsx`, `app/Postcard.jsx` | The postcard, with its facts, share panel and quests |
| `app/how-it-works/` | A cached page (ISR) that shows each Amplify feature at work |
| `app/api/live` | A server function that returns the live values for that page |
| `app/api/og` | Draws the link preview image |
| `proxy.js` | Runs before a page and adds a timestamp to the request |
| `lib/runtime.js` | Reads the visitor's location and the deploy facts from the request |
| `lib/weather.js` | Fetches the weather |
| `lib/tiles.js` | Colors and the tile pattern |
| `amplify.jsonc` | Amplify settings: app name and build commands |
