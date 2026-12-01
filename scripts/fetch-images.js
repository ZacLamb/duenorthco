// Downloads Due North's own project photos from their existing WordPress
// media library into public/img/projects at install time. Safe to re-run:
// existing files are skipped and failures never break the build.
const fs = require('fs');
const path = require('path');
const { featured } = require('../data/projects');
const out = path.join(__dirname, '..', 'public');

(async () => {
  let ok = 0, skip = 0, fail = 0;
  for (const img of featured.images) {
    const dest = path.join(out, img.local);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 5000) { skip++; continue; }
    try {
      const res = await fetch(img.src, { signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 5000) throw new Error('too small');
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, buf); ok++;
    } catch (e) { fail++; console.warn('[fetch-images] skipped', img.src, e.message); }
  }
  console.log(`[fetch-images] downloaded ${ok}, existing ${skip}, failed ${fail}`);
})().catch(e => console.warn('[fetch-images]', e.message));
