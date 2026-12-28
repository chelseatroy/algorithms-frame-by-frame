// Clicks every quiz option in every chapter. Each quiz needs exactly one option that says "Yes." and the rest "Not quite.",
// all of them buttons (so the keyboard works) with an explanation.
// Usage: node tools/quizcheck.mjs [slug...]   (with the site served on localhost:8765)
import { chromium } from 'playwright';
import { readdirSync } from 'fs';
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(new URL('../docs/chapters', import.meta.url)).map((f) => f.replace('.html', ''));
const b = await chromium.launch();
let quizzes = 0, bad = 0;
const queue = [...slugs];
await Promise.all([1, 2, 3, 4].map(async () => {
  const page = await b.newPage();
  while (queue.length) {
    const slug = queue.shift();
    await page.goto('about:blank');
    await page.goto('http://localhost:8765/#' + slug, { waitUntil: 'networkidle' });
    const out = await page.$$eval('.quiz', (qs) => qs.map((q) => {
      const opts = [...q.querySelectorAll('.opt')];
      const says = opts.map((o) => { o.click(); return q.querySelector('.why').textContent; });
      return { q: q.querySelector('.q')?.textContent.trim().slice(0, 60), n: opts.length, yes: says.filter((t) => t.startsWith('Yes.')).length,
        thin: says.filter((t) => t.length < 20).length, notButtons: opts.filter((o) => o.tagName !== 'BUTTON').length };
    }));
    for (const r of out) { quizzes++; if (r.yes !== 1 || r.thin || r.notButtons || !r.q) { bad++; console.log(slug, JSON.stringify(r)); } }
  }
}));
console.log(`${quizzes} quizzes checked, ${bad} with problems`);
await b.close();
