const fs = require('fs');

const pages = [
  { url: '/', changefreq: 'daily', priority: 1.0 },
  { url: '/SOP', changefreq: 'weekly', priority: 0.8 },
];

const baseUrl = 'https://qargoquote.com';


const generateSitemap = () => {
  const header = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;
  const footer = `</urlset>`;
  const body = pages
    .map((page) => {
      return `
  <url>
    <loc>${baseUrl}${page.url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
    })
    .join('');

  const sitemap = `${header}${body}\n${footer}`;
  fs.writeFileSync('./public/sitemap.xml', sitemap);
  console.log('Sitemap generated successfully!');
};

generateSitemap();
