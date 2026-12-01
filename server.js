const express = require('express');
const compression = require('compression');
const path = require('path');
const fs = require('fs');

const site = require('./data/site');
const services = require('./data/services');
const towns = require('./data/towns');
const projects = require('./data/projects');
const articles = require('./data/articles');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.disable('x-powered-by');
app.use(compression());
app.use(express.urlencoded({ extended: false, limit: '100kb' }));
app.use(express.json({ limit: '100kb' }));

// Force canonical host + https in production, and strip trailing slashes
app.use((req, res, next) => {
  const host = req.headers.host || '';
  if (process.env.NODE_ENV === 'production' && host.startsWith('www.')) {
    return res.redirect(301, site.url + req.originalUrl);
  }
  if (req.path.length > 1 && req.path.endsWith('/')) {
    const q = req.url.slice(req.path.length);
    return res.redirect(301, req.path.slice(0, -1) + q);
  }
  next();
});

app.use(express.static(path.join(__dirname, 'public'), { maxAge: '7d' }));

// Image helper: prefer the downloaded local copy, fall back to the original URL
const imgByKey = Object.fromEntries(projects.featured.images.map(i => [i.key, i]));
function photo(key) {
  const i = imgByKey[key];
  if (!i) return null;
  const local = path.join(__dirname, 'public', i.local);
  return { src: fs.existsSync(local) ? i.local : i.src, alt: i.alt };
}

const svcBySlug = Object.fromEntries(services.map(s => [s.slug, s]));
const townBySlug = Object.fromEntries(towns.map(t => [t.slug, t]));
const year = new Date().getFullYear();
const assetVersion = (process.env.RAILWAY_GIT_COMMIT_SHA || String(Date.now())).slice(0, 8);

app.locals = Object.assign(app.locals, { site, services, towns, projects, articles, photo, svcBySlug, townBySlug, year, assetVersion });

// ---------- schema helpers ----------
const business = {
  '@type': ['GeneralContractor', 'HomeAndConstructionBusiness'],
  '@id': site.url + '/#business',
  name: site.name,
  url: site.url,
  telephone: '+1-561-203-8629',
  email: site.email,
  slogan: site.motto,
  founder: { '@type': 'Person', name: site.principal, jobTitle: 'Principal' },
  address: { '@type': 'PostalAddress', streetAddress: site.street, addressLocality: site.city, addressRegion: site.region, postalCode: site.zip, addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  areaServed: towns.map(t => ({ '@type': 'City', name: `${t.name}, FL` })),
  priceRange: '$$$$'
};
function crumbs(list) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: list.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.url + url }))
  };
}
function faqSchema(faqs) {
  return { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
}
function render(res, view, opts) {
  const graph = [business].concat(opts.schema || []);
  res.render(view, Object.assign({}, opts, { schema: { '@context': 'https://schema.org', '@graph': graph } }));
}

// ---------- pages ----------
app.get('/', (req, res) => render(res, 'home', {
  title: 'Design-Build & Custom Home Builder in Jupiter, FL | Due North Co.',
  description: 'Due North Co. is a Jupiter, FL design-build and construction company — custom homes, full-gut renovations and residential development across northern Palm Beach and Martin counties.',
  canonical: '/',
  schema: [{ '@type': 'WebSite', name: site.name, url: site.url }]
}));

app.get('/about', (req, res) => render(res, 'about', {
  title: 'About Due North Co. | Tim Huhn, Principal | Jupiter, FL Builder',
  description: 'Founded by Tim Huhn, Due North Co. brings a decade-plus of residential development, construction and investment experience to custom homes and renovations in Jupiter, FL.',
  canonical: '/about',
  schema: [crumbs([['Home', '/'], ['About', '/about']])]
}));

app.get('/services', (req, res) => render(res, 'services', {
  title: 'Construction Services in Jupiter, FL | Design-Build, Custom Homes, Renovations',
  description: 'Design-build, custom homes, spec homes, whole-home renovations, kitchens, baths, construction management and real estate development in Jupiter and South Florida.',
  canonical: '/services',
  schema: [crumbs([['Home', '/'], ['Services', '/services']])]
}));

app.get('/services/:slug', (req, res, next) => {
  const s = svcBySlug[req.params.slug];
  if (!s) return next();
  render(res, 'service', {
    s,
    title: `${s.title} | Due North Co.`,
    description: s.metaDescription,
    canonical: `/services/${s.slug}`,
    schema: [
      crumbs([['Home', '/'], ['Services', '/services'], [s.name, `/services/${s.slug}`]]),
      { '@type': 'Service', name: s.name, serviceType: s.name, description: s.metaDescription, provider: { '@id': site.url + '/#business' }, areaServed: towns.map(t => `${t.name}, FL`) },
      faqSchema(s.faqs)
    ]
  });
});

app.get('/service-areas', (req, res) => render(res, 'areas', {
  title: 'Service Areas | Builder in Jupiter, Palm Beach & Martin County | Due North Co.',
  description: 'Due North Co. builds and renovates homes in Jupiter, Tequesta, Jupiter Island, Palm Beach Gardens, North Palm Beach, Palm Beach, Hobe Sound, Stuart and across South Florida.',
  canonical: '/service-areas',
  schema: [crumbs([['Home', '/'], ['Service Areas', '/service-areas']])]
}));

app.get('/service-areas/:slug', (req, res, next) => {
  const t = townBySlug[req.params.slug];
  if (!t) return next();
  render(res, 'town', {
    t,
    title: `${t.name}, FL Custom Home Builder & Renovations | Due North Co.`,
    description: `Design-build, custom homes and whole-home renovations in ${t.name}, FL (${t.county}). Local permitting know-how, clear budgets and direct accountability from Due North Co.`,
    canonical: `/service-areas/${t.slug}`,
    schema: [crumbs([['Home', '/'], ['Service Areas', '/service-areas'], [`${t.name}, FL`, `/service-areas/${t.slug}`]]), faqSchema(t.faqs)]
  });
});

app.get('/portfolio', (req, res) => render(res, 'portfolio', {
  title: 'Portfolio | Custom Homes & Renovations | Due North Co., Jupiter FL',
  description: 'Selected custom home and renovation projects by Due North Co., including the Marlberry Residence whole-home renovation in Jupiter, FL.',
  canonical: '/portfolio',
  schema: [crumbs([['Home', '/'], ['Portfolio', '/portfolio']])]
}));

app.get('/portfolio/marlberry-residence', (req, res) => {
  const p = projects.featured;
  render(res, 'project', {
    p,
    title: 'Marlberry Residence | Whole-Home Renovation in Jupiter, FL | Due North Co.',
    description: p.summary,
    canonical: '/portfolio/marlberry-residence',
    schema: [crumbs([['Home', '/'], ['Portfolio', '/portfolio'], [p.name, '/portfolio/marlberry-residence']])]
  });
});

app.get('/resources', (req, res) => render(res, 'resources', {
  title: 'Resource Center | Building & Renovating in Jupiter, FL | Due North Co.',
  description: 'Guides for planning custom homes and renovations in Jupiter and South Florida from Due North Co.',
  canonical: '/resources',
  schema: [crumbs([['Home', '/'], ['Resources', '/resources']])]
}));

app.get('/resources/:slug', (req, res, next) => {
  const a = articles.find(x => x.slug === req.params.slug);
  if (!a) return next();
  render(res, 'article', {
    a,
    title: `${a.title} | Due North Co.`,
    description: a.description,
    canonical: `/resources/${a.slug}`,
    schema: [
      crumbs([['Home', '/'], ['Resources', '/resources'], [a.title, `/resources/${a.slug}`]]),
      { '@type': 'Article', headline: a.title, datePublished: a.date, author: { '@type': 'Person', name: site.principal }, publisher: { '@id': site.url + '/#business' } },
      faqSchema(a.faqs)
    ]
  });
});

app.get('/subcontractors', (req, res) => render(res, 'subs', {
  title: 'Subcontractors & Trade Partners | Due North Co., Jupiter FL',
  description: 'Qualified South Florida subcontractors and trade partners: submit your company information, certificate of insurance and W-9 to bid on Due North Co. projects.',
  canonical: '/subcontractors',
  sent: req.query.sent === '1'
}));

app.get('/contact', (req, res) => render(res, 'contact', {
  title: 'Contact Due North Co. | Start Your Project in Jupiter, FL',
  description: 'Talk to Due North Co. about a custom home, renovation or development project in Jupiter and South Florida. Call (561) 203-8629.',
  canonical: '/contact',
  sent: req.query.sent === '1'
}));

app.get('/privacy-policy', (req, res) => render(res, 'privacy', {
  title: 'Privacy Policy | Due North Co.', description: 'Privacy policy for duenorthco.co.', canonical: '/privacy-policy', noindex: true
}));

// ---------- forms ----------
// Leads are forwarded to LEAD_WEBHOOK_URL (e.g. a GHL inbound webhook) when set,
// and always logged so nothing is silently lost.
app.post('/api/lead', async (req, res) => {
  const b = req.body || {};
  if (b.company_website) return res.redirect(303, '/contact?sent=1'); // honeypot
  const lead = {
    type: b.form_type === 'subcontractor' ? 'subcontractor' : 'project',
    name: String(b.name || '').slice(0, 200),
    email: String(b.email || '').slice(0, 200),
    phone: String(b.phone || '').slice(0, 50),
    company: String(b.company || '').slice(0, 200),
    trade: String(b.trade || '').slice(0, 200),
    project_type: String(b.project_type || '').slice(0, 200),
    town: String(b.town || '').slice(0, 200),
    budget: String(b.budget || '').slice(0, 100),
    timeline: String(b.timeline || '').slice(0, 100),
    message: String(b.message || '').slice(0, 5000),
    page: String(b.page || '').slice(0, 300),
    submitted_at: new Date().toISOString()
  };
  console.log('[lead]', JSON.stringify(lead));
  if (process.env.LEAD_WEBHOOK_URL) {
    try {
      await fetch(process.env.LEAD_WEBHOOK_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead), signal: AbortSignal.timeout(8000)
      });
    } catch (e) { console.error('[lead] webhook failed', e.message); }
  }
  res.redirect(303, lead.type === 'subcontractor' ? '/subcontractors?sent=1' : '/contact?sent=1');
});

// ---------- legacy WordPress URLs -> new pages ----------
const legacy = {
  '/contact-us': '/contact',
  '/subs': '/subcontractors',
  '/resource-center': '/resources',
  '/marlberry-residence': '/portfolio/marlberry-residence',
  '/jupiter-residence': '/portfolio/marlberry-residence',
  '/cambridge-residence': '/portfolio', '/catherine-residence': '/portfolio', '/foundry-residence': '/portfolio',
  '/maineline-residences': '/portfolio', '/STEPHANIE-RESIDENCE': '/portfolio', '/stephanie-residence': '/portfolio',
  '/woodland-residence': '/portfolio'
};
Object.entries(legacy).forEach(([from, to]) => app.get(from, (req, res) => res.redirect(301, to)));

// ---------- SEO plumbing ----------
function allUrls() {
  return ['/', '/about', '/services', ...services.map(s => `/services/${s.slug}`), '/service-areas',
    ...towns.map(t => `/service-areas/${t.slug}`), '/portfolio', '/portfolio/marlberry-residence',
    '/resources', ...articles.map(a => `/resources/${a.slug}`), '/subcontractors', '/contact'];
}
app.locals.allUrls = allUrls;
app.get('/sitemap.xml', (req, res) => {
  const today = new Date().toISOString().slice(0, 10);
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allUrls().map(u => `  <url><loc>${site.url}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>`);
});
app.get('/robots.txt', (req, res) => res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site.url}/sitemap.xml\n`));
app.get('/healthz', (req, res) => res.send('ok'));

app.use((req, res) => { res.status(404); render(res, '404', { title: 'Page not found | Due North Co.', description: 'Page not found.', canonical: req.path, noindex: true }); });

const PORT = process.env.PORT || 3000;
if (require.main === module) app.listen(PORT, () => console.log(`Due North Co. site on :${PORT}`));
module.exports = app;
