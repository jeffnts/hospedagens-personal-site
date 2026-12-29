import { readFile, writeFile } from 'node:fs/promises'
import { campaign, html, structuredData } from '../dist-ssr/prerender.js'

const template = await readFile('dist/index.html', 'utf8')
const root = '<div id="root"></div>'
if (!template.includes(root) || !template.includes(`rel="canonical" href="${campaign}"`)) {
  throw new Error('Confira o elemento #root e a URL canônica no index.html.')
}

const json = JSON.stringify(structuredData).replaceAll('<', '\\u003c')
const page = template
  .replace('</head>', () => `<script type="application/ld+json">${json}</script>\n</head>`)
  .replace(root, () => `<div id="root">${html}</div>`)

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${campaign}</loc></url>
</urlset>
`
await Promise.all([
  writeFile('dist/index.html', page),
  writeFile('dist/sitemap.xml', sitemap),
  writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${campaign}sitemap.xml\n`),
])
