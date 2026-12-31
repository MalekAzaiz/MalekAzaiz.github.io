// Requests every external link of the built site, logged out.
import { readdirSync, readFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
// These sites refuse scripts even when the page is public: open them in a private window.
const manual = ['www.linkedin.com', 'swim-analytics.streamlit.app', 'staketrack-demo.streamlit.app'];
const own = 'malekazaiz.github.io';

const urls = new Set();
for (const file of readdirSync(dist, { recursive: true })) {
  if (!file.endsWith('.html')) continue;
  const html = readFileSync(new URL(file.replaceAll('\\', '/'), dist), 'utf8');
  for (const [, url] of html.matchAll(/href="(https?:[^"]+)"/g)) if (new URL(url).host !== own) urls.add(url);
}

const results = await Promise.all(
  [...urls].map(async (url) => {
    if (manual.includes(new URL(url).host)) return ['manual', url];
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
      return [res.ok ? 'ok' : `FAIL ${res.status}`, url];
    } catch (error) {
      return [`FAIL ${error.message}`, url];
    }
  }),
);
for (const [status, url] of results) console.log(status.padEnd(8), url);
if (results.some(([status]) => status.startsWith('FAIL'))) process.exitCode = 1;
