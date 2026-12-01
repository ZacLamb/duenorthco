// Crawls the running site from / and reports broken internal links,
// pages not in the sitemap, and how many internal links point at each page.
const base = process.argv[2] || 'http://localhost:3000';
(async () => {
  const seen = new Map(), inbound = {}, queue = ['/'], broken = [];
  while (queue.length) {
    const u = queue.shift(); if (seen.has(u)) continue;
    const r = await fetch(base + u, { redirect: 'manual' }); seen.set(u, r.status);
    if (r.status >= 400) { broken.push(u); continue; }
    if (r.status >= 300) continue;
    const html = await r.text();
    for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
      const h = m[1]; if (/\.(css|js|svg|xml|txt|jpg|png)$/.test(h)) continue;
      inbound[h] = (inbound[h] || 0) + 1; if (!seen.has(h)) queue.push(h);
    }
  }
  const sm = await (await fetch(base + '/sitemap.xml')).text();
  const smUrls = [...sm.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map(m => m[1] || '/');
  const orphans = smUrls.filter(u => !inbound[u] && u !== '/');
  console.log('pages crawled:', [...seen.values()].filter(s => s === 200).length, '| sitemap urls:', smUrls.length);
  console.log('broken:', broken.length ? broken : 'none');
  console.log('sitemap pages with no inbound links:', orphans.length ? orphans : 'none');
  const min = smUrls.map(u => [u, inbound[u] || 0]).sort((a, b) => a[1] - b[1]).slice(0, 5);
  console.log('least-linked pages:', min.map(x => x.join(' ← ')).join(' | '));
  process.exit(broken.length ? 1 : 0);
})();
