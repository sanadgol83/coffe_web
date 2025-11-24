import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import https from 'node:https'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const root = path.resolve(__dirname, '..')
const outDir = path.join(root, 'public', 'images')

const files = [
  { url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=70&w=600&auto=format&fit=crop', name: 'espresso.jpg' },
  { url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=70&w=600&auto=format&fit=crop', name: 'americano.jpg' },
  { url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=70&w=600&auto=format&fit=crop', name: 'latte.jpg' },
  { url: 'https://images.unsplash.com/photo-1529078155058-5d716f45d604?q=70&w=600&auto=format&fit=crop', name: 'cappuccino.jpg' },
  { url: 'https://images.unsplash.com/photo-1497636577773-f1231844b336?q=70&w=600&auto=format&fit=crop', name: 'mocha.jpg' },
  { url: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?q=70&w=600&auto=format&fit=crop', name: 'iced-latte.jpg' },
  { url: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?q=70&w=600&auto=format&fit=crop', name: 'tea.jpg' },
  { url: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=70&w=600&auto=format&fit=crop', name: 'cheesecake.jpg' },
]

const agent = new https.Agent({ keepAlive: true, timeout: 15000 })

async function download(url, dest, attempt = 1) {
  try {
    const res = await fetch(url, { agent, headers: { 'User-Agent': 'curl/8' } })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const buf = Buffer.from(await res.arrayBuffer())
    await fs.promises.writeFile(dest, buf)
  } catch (e) {
    if (attempt < 3) {
      await new Promise(r => setTimeout(r, 1000 * attempt))
      return download(url, dest, attempt + 1)
    }
    // Fallback: write a simple placeholder so UI still works
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><rect width="600" height="400" fill="#222"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#fff" font-family="Arial" font-size="24">Image unavailable</text></svg>`
    await fs.promises.writeFile(dest.replace(/\.jpg$/, '.svg'), Buffer.from(svg))
    console.warn(`Failed to download ${url}. Wrote placeholder.`)
  }
}

async function main() {
  await fs.promises.mkdir(outDir, { recursive: true })
  for (const f of files) {
    const p = path.join(outDir, f.name)
    process.stdout.write(`Downloading ${f.name}... `)
    await download(f.url, p)
    console.log('done')
  }
  console.log('All images saved to public/images')
}

main().catch((e) => { console.error(e); process.exit(1) })


