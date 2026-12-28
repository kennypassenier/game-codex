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
                        { text: 'Travel and mounts', link: '/wow-forever/travel-and-mounts' },
                        { text: 'Groups and dungeons', link: '/wow-forever/groups-and-dungeons' },
                        { text: 'Bags and bank', link: '/wow-forever/bags-and-bank' },
                        { text: 'Professions', link: '/wow-forever/professions' },
                        { text: 'Fishing', link: '/wow-forever/fishing' },
                        { text: 'Camping', link: '/wow-forever/camping' },
                        { text: 'Legacy', link: '/wow-forever/legacy' },
                        { text: 'Legacy points guide', link: '/wow-forever/legacy-guide' },
                        { text: 'PvP and honor', link: '/wow-forever/pvp' },
                        { text: 'Transmog', link: '/wow-forever/transmog' }
                    ]
                },
                {
                    text: 'Setup',
                    collapsed: false,
                    items: [
                        { text: 'Overview', link: '/wow-forever/setup/' },
                        { text: 'Backup and restore', link: '/wow-forever/setup/backup-and-restore' },
                        { text: 'Addon inventory', link: '/wow-forever/setup/addon-inventory' },
                        { text: 'Addon categories', link: '/wow-forever/setup/addon-categories' },
                        { text: 'Addon features', link: '/wow-forever/setup/features/' },
                        { text: 'Features: combat', link: '/wow-forever/setup/features/combat' },
                        { text: 'Features: questing', link: '/wow-forever/setup/features/questing' },
                        { text: 'Features: maps', link: '/wow-forever/setup/features/maps' },
                        { text: 'Features: bags', link: '/wow-forever/setup/features/bags' },
                        { text: 'Features: auction house', link: '/wow-forever/setup/features/auction' },
                        { text: 'Features: chat', link: '/wow-forever/setup/features/chat' },
                        { text: 'Features: professions', link: '/wow-forever/setup/features/professions' },
                        { text: 'Features: gear', link: '/wow-forever/setup/features/gear' },
                        { text: 'Features: dungeons and raids', link: '/wow-forever/setup/features/dungeons' },
                        { text: 'Features: interface', link: '/wow-forever/setup/features/interface' },
                        { text: 'Action log', link: '/wow-forever/setup/action-log' },
                        { text: 'GearRouter (own addon)', link: '/wow-forever/setup/gearrouter' },
                        { text: 'Game settings', link: '/wow-forever/setup/game-settings' },
                        { text: 'UI layout', link: '/wow-forever/setup/ui-layout' }
                    ]
                },
                {
                    text: 'Controls',
                    collapsed: false,
                    items: [
                        { text: 'G502 setup', link: '/wow-forever/controls/g502-setup' },
                        { text: 'Keybind scheme', link: '/wow-forever/controls/keybind-scheme' }
                    ]
                },
                {
                    text: 'Playbooks',
                    items: [
                        { text: 'Overview', link: '/wow-forever/playbooks/' },
                        { text: 'Feral Druid', link: '/wow-forever/playbooks/feral-druid' },
                        { text: 'Protection Warrior', link: '/wow-forever/playbooks/protection-warrior' },
                        { text: 'Beast Mastery Hunter', link: '/wow-forever/playbooks/beast-mastery-hunter' },
                        { text: 'Frost Mage', link: '/wow-forever/playbooks/frost-mage' },
                        { text: 'Affliction Warlock', link: '/wow-forever/playbooks/affliction-warlock' },
                        { text: 'Combat Rogue', link: '/wow-forever/playbooks/combat-rogue' },
                        { text: 'Subtlety Rogue', link: '/wow-forever/playbooks/subtlety-rogue' },
                        { text: 'Enhancement Shaman', link: '/wow-forever/playbooks/enhancement-shaman' },
                        { text: 'Retribution Paladin', link: '/wow-forever/playbooks/retribution-paladin' },
                        { text: 'Shadow Priest', link: '/wow-forever/playbooks/shadow-priest' }
                    ]
                },
                {
                    text: 'Characters',
                    collapsed: false,
                    items: [
                        { text: 'Roster', link: '/wow-forever/characters/' },
                        { text: 'Courteney Ox', link: '/wow-forever/characters/courteney-ox' },
                        { text: 'Shania Gooris', link: '/wow-forever/characters/shania-gooris' },
                        { text: 'Laura Tesoro', link: '/wow-forever/characters/laura-tesoro' },
                        { text: 'Flip Kowlier', link: '/wow-forever/characters/flip-kowlier' },
                        { text: 'Keira Quietly', link: '/wow-forever/characters/keira-quietly' },
                        { text: 'Grim Burton', link: '/wow-forever/characters/grim-burton' },
                        { text: 'Spark Twain', link: '/wow-forever/characters/spark-twain' },
                        { text: 'Aura Dern', link: '/wow-forever/characters/aura-dern' },
                        { text: 'Pray Romano', link: '/wow-forever/characters/pray-romano' }
                    ]
                },
                {
                    text: 'Gold making',
                    collapsed: false,
                    items: [
                        { text: 'Overview', link: '/wow-forever/gold/' },
                        { text: 'TSM setup', link: '/wow-forever/gold/tsm-setup' },
                        { text: 'Professions plan', link: '/wow-forever/gold/professions-plan' },
                        { text: 'Alt gear plan', link: '/wow-forever/gold/alt-gear-plan' },
                        { text: 'Checked methods', link: '/wow-forever/gold/checked-methods' },
                        { text: 'Crafting profits', link: '/wow-forever/gold/crafting-profits' },
                        { text: 'Profession costs', link: '/wow-forever/gold/profession-costs' }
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
