import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import taskLists from 'markdown-it-task-lists'
import abbr from 'markdown-it-abbr'
import { groupIconMdPlugin, groupIconVitePlugin } from 'vitepress-plugin-group-icons'

const repo = 'https://github.com/kennypassenier/game-codex'

export default withMermaid({
    ...defineConfig({
    vite: {
        plugins: [groupIconVitePlugin()],
        optimizeDeps: { include: ['mermaid > fastdom', 'mermaid > fastdom/extensions/fastdom-promised.js'] }
    },
    title: 'Game Codex',
    description: 'Personal knowledge base for the games I play: builds, routes, dungeons, professions and macros.',
    lang: 'en-US',
    base: '/game-codex/',

    cleanUrls: true,
    lastUpdated: true,
    sitemap: { hostname: 'https://kennypassenier.github.io/game-codex/' },

    markdown: {
        math: true,
        config: (md) => {
            md.use(taskLists, { enabled: true })
            md.use(abbr)
            md.use(groupIconMdPlugin)
        },
        lineNumbers: true,
        image: { lazyLoading: true }
    },

    themeConfig: {
        search: { provider: 'local' },
        outline: { level: [2, 3] },
        externalLinkIcon: true,

        editLink: {
            pattern: `${repo}/edit/main/docs/:path`,
            text: 'Edit this page on GitHub'
        },
        socialLinks: [{ icon: 'github', link: repo }],
        footer: {
            message: 'Personal knowledge base, built with VitePress.',
            copyright: 'MIT license'
        },

        nav: [
            { text: 'WoW Forever', link: '/wow-forever/', activeMatch: '/wow-forever/' },
            { text: 'Roadmap', link: '/roadmap' }
        ],

        sidebar: {
            '/wow-forever/': [
                {
                    text: 'WoW Forever',
                    items: [
                        { text: 'Overview', link: '/wow-forever/' },
                        { text: 'Glossary', link: '/wow-forever/glossary' }
                    ]
                },
                {
                    text: 'Game mechanics',
                    items: [
                        { text: 'Character basics', link: '/wow-forever/character-basics' },
                        { text: 'Experience and leveling', link: '/wow-forever/experience' },
                        { text: 'Looting', link: '/wow-forever/looting' },
                        { text: 'Death and durability', link: '/wow-forever/death-and-durability' },
                        { text: 'Travel and mounts', link: '/wow-forever/travel-and-mounts' },
                        { text: 'Groups and dungeons', link: '/wow-forever/groups-and-dungeons' },
                        { text: 'Bags and bank', link: '/wow-forever/bags-and-bank' },
                        { text: 'Professions', link: '/wow-forever/professions' },
                        { text: 'Fishing', link: '/wow-forever/fishing' },
                        { text: 'Camping', link: '/wow-forever/camping' },
                        { text: 'Legacy', link: '/wow-forever/legacy' },
                        { text: 'PvP and honor', link: '/wow-forever/pvp' },
                        { text: 'Transmog', link: '/wow-forever/transmog' }
                    ]
                }
            ]
        }
    }
}),
    mermaid: {
        theme: 'default',
        themeVariables: { fontSize: '18px' },
        flowchart: { useMaxWidth: false, htmlLabels: true, padding: 16, nodeSpacing: 40, rankSpacing: 50 },
        sequence: { useMaxWidth: false, actorFontSize: 18, messageFontSize: 17, noteFontSize: 16, width: 170, boxMargin: 10 }
    },
    mermaidPlugin: { class: 'mermaid' }
})
