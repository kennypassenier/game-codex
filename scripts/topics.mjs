// Keeps related Codex pages in step. Topics live in codex/topics.json.
// Usage: node scripts/topics.mjs <check | stale | impact <topic|file ...> | checked <file ...>>
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { matchesGlob as matches } from 'node:path'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))

const now = Date.now()
const { topics, history } = JSON.parse(readFileSync('codex/topics.json', 'utf8'))
const checked = JSON.parse(readFileSync('codex/checked.json', 'utf8'))
const allPages = readdirSync('docs', { recursive: true })
    .map((file) => file.replaceAll('\\', '/'))
    .filter((file) => file.endsWith('.md') && !/^(\.vitepress|snippets|public)\//.test(file))
    .sort()

const expand = (patterns) => allPages.filter((page) => patterns.some((pattern) => matches(page, pattern)))
const pagesOf = (topic) => expand([...topic.facts, ...topic.pages]).filter((page) => !history.includes(page))

function fail(message) {
    console.error(message)
    process.exit(1)
}

/** Accepts paths with or without the docs/ prefix. */
function toPage(file) {
    const page = file.replaceAll('\\', '/').replace(/^(\.\/)?docs\//, '')
    if (!allPages.includes(page)) fail(`No such page: ${file}`)
    return page
}

/** Time of the last content change: now for uncommitted pages, else the last commit. */
function changedAt(page) {
    const git = (...args) => execFileSync('git', [...args, '--', `docs/${page}`], { encoding: 'utf8' }).trim()
    if (git('status', '--porcelain')) return now
    return Number(git('log', '-1', '--format=%ct')) * 1000
}

/** Fingerprint of a page's content, independent of line endings. */
function versionOf(page) {
    const text = readFileSync(`docs/${page}`, 'utf8').replaceAll('\r\n', '\n')
    return createHash('sha256').update(text).digest('hex').slice(0, 12)
}

/** Every page must belong to a topic and every path in the map must exist. */
function check() {
    const problems = []
    const covered = new Set(history)
    for (const [name, topic] of Object.entries(topics)) {
        for (const pattern of [...topic.facts, ...topic.pages]) {
            if (!expand([pattern]).length) problems.push(`Topic "${name}" names a page that does not exist: ${pattern}`)
        }
        pagesOf(topic).forEach((page) => covered.add(page))
    }
    for (const page of allPages) {
        if (!covered.has(page)) problems.push(`Page without a topic: ${page} (add it to codex/topics.json)`)
    }
    if (problems.length) fail(problems.join('\n'))
    console.log(`${allPages.length} pages, ${Object.keys(topics).length} topics: complete.`)
}

/** Lists pages whose facts page changed after they were last edited or checked. */
function stale() {
    const cache = new Map()
    const time = (page) => {
        if (!cache.has(page)) cache.set(page, changedAt(page))
        return cache.get(page)
    }
    const reasons = new Map()
    for (const [name, topic] of Object.entries(topics)) {
        for (const page of pagesOf(topic)) {
            for (const fact of topic.facts) {
                if (fact === page || time(fact) <= time(page) || checked[page]?.[fact] === versionOf(fact)) continue
                reasons.set(page, [...(reasons.get(page) ?? []), `${name}: ${fact}`])
            }
        }
    }
    if (!reasons.size) return console.log('No pages to check.')
    console.log(`${reasons.size} pages to check:\n`)
    for (const [page, why] of reasons) console.log(`- ${page}  <- ${why.join('; ')}`)
}

/** Lists what to check for a topic, or for every topic that contains the given pages. */
function impact(args) {
    if (!args.length) fail(`Give a topic or a page. Topics: ${Object.keys(topics).join(', ')}`)
    const names = new Set()
    for (const arg of args) {
        if (topics[arg]) names.add(arg)
        else {
            const page = toPage(arg)
            Object.entries(topics).filter(([, topic]) => pagesOf(topic).includes(page)).forEach(([name]) => names.add(name))
        }
    }
    for (const name of names) {
        console.log(`\n${name}: ${topics[name].when}`)
        pagesOf(topics[name]).forEach((page) => console.log(`- ${page}${topics[name].facts.includes(page) ? '  (facts live here)' : ''}`))
    }
}

/** Records which version of its facts pages each page was read against and still held. */
function markChecked(files) {
    if (!files.length) fail('Give the pages you read.')
    for (const page of files.map(toPage)) {
        const facts = Object.values(topics).filter((topic) => pagesOf(topic).includes(page)).flatMap((topic) => topic.facts)
        checked[page] = Object.fromEntries([...new Set(facts)].filter((fact) => fact !== page).sort().map((fact) => [fact, versionOf(fact)]))
    }
    const sorted = Object.fromEntries(Object.entries(checked).filter(([page]) => allPages.includes(page)).sort())
    writeFileSync('codex/checked.json', `${JSON.stringify(sorted, null, 2)}\n`)
}

const [command, ...args] = process.argv.slice(2)
const commands = { check, stale, impact: () => impact(args), checked: () => markChecked(args) }
if (!commands[command]) fail('Commands: check, stale, impact <topic|file ...>, checked <file ...>')
commands[command]()
