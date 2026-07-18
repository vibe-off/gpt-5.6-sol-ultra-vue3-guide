import fs from 'node:fs'
import path from 'node:path'

const distRoot = path.resolve(process.cwd(), 'docs/.vitepress/dist')
const requestedBase = process.env.VITEPRESS_BASE || '/'
const expectedBase = `/${requestedBase.replace(/^\/+|\/+$/g, '')}/`.replace('//', '/')

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name)
    return entry.isDirectory() ? walk(fullPath) : [fullPath]
  })
}

function isFile(relativePath) {
  return fs.existsSync(path.join(distRoot, relativePath))
}

function candidatesFor(urlPath) {
  let relativePath = urlPath.slice(expectedBase.length)
  try {
    relativePath = decodeURIComponent(relativePath)
  } catch {
    // Keep the authored URL so a validation error remains actionable.
  }

  relativePath = relativePath.replace(/^\/+/, '')
  if (!relativePath || relativePath.endsWith('/')) {
    return [path.join(relativePath, 'index.html')]
  }

  if (path.extname(relativePath)) return [relativePath]
  return [relativePath, `${relativePath}.html`, path.join(relativePath, 'index.html')]
}

if (!fs.existsSync(distRoot)) {
  console.error('Build output is missing. Run the VitePress build first.')
  process.exit(1)
}

const requiredArtifacts = ['index.html', '404.html', 'logo.svg', 'robots.txt', 'sitemap.xml']
const errors = requiredArtifacts
  .filter((artifact) => !isFile(artifact))
  .map((artifact) => `Missing build artifact: ${artifact}`)

const htmlFiles = walk(distRoot).filter((file) => file.endsWith('.html'))
const checkedTargets = new Set()

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8')
  const relativeFile = path.relative(distRoot, file).replaceAll(path.sep, '/')
  const attributePattern = /\b(?:href|src)=["']([^"']+)["']/g

  for (const match of html.matchAll(attributePattern)) {
    const target = match[1]
    if (!target.startsWith('/') || target.startsWith('//') || target.startsWith('/@')) continue

    const urlPath = target.split('#')[0].split('?')[0]
    if (expectedBase !== '/' && !urlPath.startsWith(expectedBase)) {
      errors.push(`${relativeFile} has an unbased URL: ${target}`)
      continue
    }

    if (!urlPath || checkedTargets.has(urlPath)) continue
    checkedTargets.add(urlPath)
    const candidates = candidatesFor(urlPath)
    if (!candidates.some(isFile)) {
      errors.push(`${relativeFile} links to a missing build target: ${target}`)
    }
  }
}

if (errors.length > 0) {
  console.error('Generated-site validation failed:')
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}

console.log(
  `Build check passed: ${htmlFiles.length} HTML files and ${checkedTargets.size} local targets under ${expectedBase}`
)
