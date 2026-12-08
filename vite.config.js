import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Генерує robots.txt і sitemap.xml під час збірки з VITE_SITE_URL (.env)
function seoFiles(siteUrl) {
  return {
    name: 'seo-files',
    // Підставляє адресу в index.html навіть без файлу .env
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replaceAll('%VITE_SITE_URL%', siteUrl),
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
      })
    },
  }
}

// `npm run build` — звичайна збірка в dist/
// `npm run build:single` — один самодостатній HTML у dist-single/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = (env.VITE_SITE_URL || 'https://universitasinfinita.netlify.app').replace(/\/$/, '')
  return {
    plugins: [react(), tailwindcss(), seoFiles(siteUrl), ...(mode === 'single' ? [viteSingleFile()] : [])],
    build: mode === 'single' ? { outDir: 'dist-single', assetsInlineLimit: 100000000 } : {},
  }
})
