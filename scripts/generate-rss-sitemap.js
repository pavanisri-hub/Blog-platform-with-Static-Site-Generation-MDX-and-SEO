const fs = require('fs')
const path = require('path')
const matter = require('gray-matter')

async function generate() {
  const postsDirectory = path.join(process.cwd(), 'posts')
  let filenames = []
  try {
    if (fs.existsSync(postsDirectory)) {
      filenames = fs.readdirSync(postsDirectory)
    }
  } catch (e) {
    console.warn('Could not read posts directory:', e.message)
  }

  const posts = filenames.map((filename) => {
    try {
      const filePath = path.join(postsDirectory, filename)
      if (!fs.statSync(filePath).isFile()) return null

      const fileContents = fs.readFileSync(filePath, 'utf8')
      const { data } = matter(fileContents)

      return {
        slug: filename.replace(/\.mdx$/, ''),
        title: data.title || filename,
        date: data.date || new Date().toISOString(),
        excerpt: data.excerpt || '',
      }
    } catch (e) {
      console.warn(`Skipping malformed post ${filename}:`, e.message)
      return null
    }
  }).filter(Boolean).sort((a, b) => (a.date > b.date ? -1 : 1))

  const baseUrl = process.env.BASE_URL || 'http://localhost:3000'

  // Generate Sitemap
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}</loc>
  </url>
  <url>
    <loc>${baseUrl}/blog</loc>
  </url>
  ${posts
      .map((post) => {
        return `
  <url>
    <loc>${baseUrl}/posts/${post.slug}</loc>
  </url>`;
      })
      .join('')}
</urlset>
`

  if (!fs.existsSync('public')) {
    fs.mkdirSync('public', { recursive: true });
  }

  fs.writeFileSync('public/sitemap.xml', sitemap)

  // Generate RSS
  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
  <title>Next.js Blog Platform</title>
  <link>${baseUrl}</link>
  <description>A production-ready Next.js Blog Platform using SSG and MDX.</description>
  ${posts
      .map((post) => {
        return `
  <item>
    <title>${post.title}</title>
    <link>${baseUrl}/posts/${post.slug}</link>
    <description>${post.excerpt}</description>
    <pubDate>${new Date(post.date).toUTCString()}</pubDate>
  </item>`;
      })
      .join('')}
</channel>
</rss>`

  fs.writeFileSync('public/rss.xml', rss)

  console.log('Sitemap & RSS generated successfully!')
}

generate()
