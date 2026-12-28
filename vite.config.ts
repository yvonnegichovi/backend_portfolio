import { mkdirSync, readFileSync, writeFileSync } from 'fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { pages } from './src/data/pages'

const siteUrl = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'yvonnegichovi.com'}/`

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const projectPages = (): Plugin => ({
  name: 'project-pages',
  apply: 'build',
  transformIndexHtml: (html) => html.replace(/(<meta property="og:url" content=")[^"]*/, (_, tag) => tag + siteUrl),
  closeBundle() {
    const html = readFileSync('dist/index.html', 'utf8')
    writeFileSync('dist/404.html', html)
    for (const page of pages) {
      const title = escapeHtml(`${page.name} | Yvonne Gichovi`)
      const hook = escapeHtml(page.hook)
      const dir = `dist/work/${page.slug}`
      mkdirSync(dir, { recursive: true })
      writeFileSync(`${dir}/index.html`, html
        .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
        .replace(/(<meta name="description" content=")[^"]*/, (_, tag) => tag + hook)
        .replace(/(<meta property="og:title" content=")[^"]*/, (_, tag) => tag + title)
        .replace(/(<meta property="og:description" content=")[^"]*/, (_, tag) => tag + hook)
        .replace(/(<meta property="og:url" content="[^"]*)/, (_, tag) => `${tag}work/${page.slug}/`))
    }
  },
})

export default defineConfig({
  plugins: [react(), projectPages()],
  base: '/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
})
