// Pictures of every figure in the book at two moments, laid out on contact sheets, for checking a color change.
// Usage: node tools/figsheet.mjs <base-url> <out-dir> [light|dark] [chapter,chapter]
import { chromium } from 'playwright';
import { readdirSync, readFileSync } from 'fs';
const [base, out, theme = 'light', only] = process.argv.slice(2);
const dir = new URL('../docs/chapters/', import.meta.url).pathname;
const slugs = readdirSync(dir).filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5)).filter((s) => (only ? only.split(',').includes(s) : /data-walk/.test(readFileSync(dir + s + '.html', 'utf8'))));
const b = await chromium.launch();
const shots = {};
async function chapter(slug) {
  const p = await b.newPage({ viewport: { width: 1100, height: 900 }, colorScheme: theme });
  p.on('pageerror', (e) => console.log('ERR', slug, e.message));
  await p.goto(`${base}#${slug}`, { waitUntil: 'load' });
  await p.waitForSelector('[data-walk] svg', { timeout: 20000 });
  await p.waitForTimeout(800);
  // Some figures sit inside answers and fold-outs: open them. The Review button would cover others.
  await p.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); document.querySelectorAll('[hidden]').forEach((x) => { x.hidden = false; }); });
  await p.addStyleTag({ content: '#page-review-host { display: none !important; }' });
  shots[slug] = [];
  for (const h of await p.$$('[data-walk]')) {
    const name = await h.getAttribute('data-walk');
    try {
    const pause = await h.$('[data-a=play]');
    if (pause && /Pause/.test(await pause.textContent())) await pause.click();
    const go = (n) => h.evaluate((el, k) => { for (let i = 0; i < k; i++) { const x = el.querySelector('[data-a=next]'); if (!x || x.disabled) return i; x.click(); } return k; }, n);
    const back = (n) => h.evaluate((el, k) => { for (let i = 0; i < k; i++) { const x = el.querySelector('[data-a=prev]'); if (!x || x.disabled) return; x.click(); } }, n);
    const snap = async () => { await p.waitForTimeout(650); const sv = (await h.$('.walk-stage')) || (await h.$('svg')); return (await sv.screenshot({ timeout: 5000 })).toString('base64'); };
    if (await h.$('[data-a=next]')) {
      await back(400); const n = await go(400); const end = await snap(); await back(Math.ceil(n / 2)); shots[slug].push([name + ' mid', await snap()], [name + ' end', end]);
    } else shots[slug].push([name, await snap()]);
    } catch (e) { console.log('FAIL', slug, name, e.message.split('\n')[0]); }
  }
  await p.close();
}
const q = [...slugs];
await Promise.all([1, 2, 3, 4].map(async () => { while (q.length) { const s = q.shift(); try { await chapter(s); } catch (e) { console.log('FAIL', s, e.message.split('\n')[0]); } } }));
const all = slugs.flatMap((s) => (shots[s] || []).map(([n, d]) => [s + ': ' + n, d]));
const p = await b.newPage({ viewport: { width: 1600, height: 1000 } });
for (let i = 0, k = 0; i < all.length; i += 16, k++) {
  await p.setContent(`<body style="margin:6px;font:14px sans-serif;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;align-items:start">${all.slice(i, i + 16).map(([n, d]) => `<div><b>${n}</b><img style="width:100%;border:1px solid #999" src="data:image/png;base64,${d}"></div>`).join('')}</body>`);
  await p.screenshot({ path: `${out}/${theme}-${String(k).padStart(2, '0')}.png`, fullPage: true });
}
console.log(all.length, 'pictures');
await b.close();
