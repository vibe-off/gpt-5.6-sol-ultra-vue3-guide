import fs from 'node:fs'
import path from 'node:path'

const docsRoot = path.resolve(process.cwd(), 'docs')

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name)
    return entry.isDirectory() ? walk(fullPath) : [fullPath]
  })
}

const markdownFiles = walk(docsRoot).filter((file) => file.endsWith('.md'))
const brokenLinks = []
const placeholders = []
const metadataErrors = []
const unsafeThemeLinks = []

const requiredPages = [
  'index.md',
  'start/index.md',
  'foundations/html.md',
  'foundations/css.md',
  'foundations/javascript.md',
  'vue/mental-model.md',
  'vue/reactivity.md',
  'vue/components.md',
  'vue/router-pinia.md',
  'projects/capstone.md',
  'teaching/12-week-plan.md',
  'reference/debug-playbook.md',
  'reference/resources.md'
]

for (const requiredPage of requiredPages) {
  const absolutePath = path.join(docsRoot, requiredPage)
  if (!fs.existsSync(absolutePath)) {
    brokenLinks.push('Missing required page: ' + requiredPage)
  }
}

function resolveLocalLink(sourceFile, rawTarget) {
  const withoutHash = rawTarget.split('#')[0].split('?')[0]
  if (!withoutHash) return true

  let decodedTarget
  try {
    decodedTarget = decodeURIComponent(withoutHash)
  } catch {
    decodedTarget = withoutHash
  }

  const basePath = decodedTarget.startsWith('/')
    ? path.join(docsRoot, decodedTarget.slice(1))
    : path.resolve(path.dirname(sourceFile), decodedTarget)

  const extension = path.extname(basePath)
  const candidates = extension
    ? [basePath, path.join(docsRoot, 'public', decodedTarget.replace(/^\/+/, ''))]
    : [basePath + '.md', path.join(basePath, 'index.md')]

  return candidates.some((candidate) => {
    const resolvedCandidate = path.resolve(candidate)
    const isInsideDocs =
      resolvedCandidate === docsRoot || resolvedCandidate.startsWith(docsRoot + path.sep)
    return isInsideDocs && fs.existsSync(resolvedCandidate)
  })
}

function stripFencedCode(content) {
  let fence
  return content
    .split(/\r?\n/)
    .map((line) => {
      const match = line.match(/^\s*(`{3,}|~{3,})/)
      if (match) {
        const marker = match[1]
        if (!fence) fence = marker
        else if (marker[0] === fence[0] && marker.length >= fence.length) fence = undefined
        return ''
      }
      return fence ? '' : line
    })
    .join('\n')
}

let totalCharacters = 0
let totalHeadings = 0

for (const file of markdownFiles) {
  const content = fs.readFileSync(file, 'utf8')
  const relativeFile = path.relative(docsRoot, file).replaceAll(path.sep, '/')
  const frontmatterMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)
  if (!frontmatterMatch) {
    metadataErrors.push(`${relativeFile}: missing frontmatter`)
  } else {
    const frontmatter = frontmatterMatch[1]
    if (!/^title:\s*\S+/m.test(frontmatter)) {
      metadataErrors.push(`${relativeFile}: missing title`)
    }
    if (relativeFile !== 'index.md' && !/^description:\s*\S+/m.test(frontmatter)) {
      metadataErrors.push(`${relativeFile}: missing description`)
    }
  }

  totalCharacters += content.replace(/\s/g, '').length
  totalHeadings += (content.match(/^#{1,3}\s+/gm) || []).length

  if (/\b(?:TODO|TBD|PLACEHOLDER)\b/.test(content)) {
    placeholders.push(relativeFile)
  }

  const authoredContent = stripFencedCode(content).replace(/(`+)([^\n]*?)\1/g, '')
  const targets = []
  const markdownLinkPattern = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+["'][^)]*["'])?\)/g
  for (const match of authoredContent.matchAll(markdownLinkPattern)) targets.push(match[1])

  const htmlLinkPattern = /\b(?:href|src)=["']([^"']+)["']/g
  for (const match of authoredContent.matchAll(htmlLinkPattern)) targets.push(match[1])

  for (const rawTarget of targets) {
    const target = rawTarget.replace(/^<|>$/g, '')
    if (/^(?:https?:|mailto:|tel:)/.test(target) || target.startsWith('#')) continue
    if (!resolveLocalLink(file, target)) {
      brokenLinks.push(relativeFile + ' -> ' + target)
    }
  }
}

const themeRoot = path.join(docsRoot, '.vitepress', 'theme')
if (fs.existsSync(themeRoot)) {
  const themeFiles = walk(themeRoot).filter((file) => /\.(?:vue|ts)$/.test(file))
  for (const file of themeFiles) {
    const content = fs.readFileSync(file, 'utf8')
    const relativeFile = path.relative(docsRoot, file).replaceAll(path.sep, '/')
    for (const match of content.matchAll(/\b(?:href|src)=["'](\/(?!\/)[^"']*)["']/g)) {
      unsafeThemeLinks.push(`${relativeFile} -> ${match[1]}`)
    }
  }
}

if (placeholders.length > 0) {
  console.error('Placeholder markers found in: ' + placeholders.join(', '))
}

if (brokenLinks.length > 0) {
  console.error('Broken local links or missing pages:')
  for (const link of brokenLinks) console.error('  - ' + link)
}

if (metadataErrors.length > 0) {
  console.error('Invalid page metadata:')
  for (const error of metadataErrors) console.error('  - ' + error)
}

if (unsafeThemeLinks.length > 0) {
  console.error('Theme links must use withBase instead of raw root paths:')
  for (const link of unsafeThemeLinks) console.error('  - ' + link)
}

if (
  placeholders.length > 0 ||
  brokenLinks.length > 0 ||
  metadataErrors.length > 0 ||
  unsafeThemeLinks.length > 0
) {
  process.exit(1)
}

console.log(
  'Content check passed: ' +
  markdownFiles.length +
  ' pages, ' +
  totalHeadings +
  ' headings, ' +
  totalCharacters.toLocaleString('en-US') +
  ' non-whitespace characters.'
)
