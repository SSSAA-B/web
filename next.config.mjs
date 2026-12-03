import { readFileSync } from 'node:fs';

// The app's name, read from amplify.jsonc so the nav always matches the Amplify app.
const appName = (readFileSync(new URL('./amplify.jsonc', import.meta.url), 'utf8').match(/"name"\s*:\s*"([^"]+)"/) || [])[1] || 'my-amplify-app';

// Bake build facts into the server bundle so the page can show which deploy is live.
const buildTime = new Date().toISOString();
const buildId = Math.random().toString(36).slice(2, 9);

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { BUILD_TIME: buildTime, BUILD_SHORT_ID: buildId, APP_NAME: appName },
};
export default nextConfig;
