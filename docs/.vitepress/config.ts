import { defineConfig, type HeadConfig } from 'vitepress'

const SITE_URL = 'https://notyetnot.com'
const DEFAULT_TITLE = '细而研之 — 永嘉玄觉《禅宗永嘉集》“明其是非”段精读 | notyetnot'
const DEFAULT_DESC =
  '永嘉玄觉《禅宗永嘉集》“明其是非”段精读：从逐字训诂、表态楼梯到流程图与 Z₂ 数学模型，辨明肯定与否定连绵细微的是非之惑。'
const DEFAULT_KEYWORDS =
  '细而研之,notyetnot,永嘉玄觉,禅宗永嘉集,明其是非,是非之惑,神清虑静,表态楼梯,双非,四句,中观四句,Yongjia Xuanjue,tetralemma,double negation'

export default defineConfig({
  lang: 'zh-CN',
  title: '细而研之',
  titleTemplate: ':title · 细而研之 notyetnot',
  description: DEFAULT_DESC,
  cleanUrls: true,
  appearance: true,
  lastUpdated: false,

  markdown: {
    math: true
  },

  sitemap: {
    hostname: SITE_URL
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#FAF9F6', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#161615', media: '(prefers-color-scheme: dark)' }],
    ['meta', { name: 'author', content: '细而研之 · notyetnot' }],
    ['meta', { property: 'og:site_name', content: '细而研之 · notyetnot' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/og-card.svg` }],
    ['meta', { property: 'og:image:alt', content: '细而研之 · notyetnot — 永嘉玄觉《明其是非》精读与表态楼梯图解' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${SITE_URL}/og-card.svg` }],
    [
      'link',
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com'
      }
    ],
    [
      'link',
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: ''
      }
    ],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600;700&display=swap'
      }
    ]
  ],

  transformHead({ pageData }) {
    const head: HeadConfig[] = []
    const fm = pageData.frontmatter || {}
    const isHome = pageData.relativePath === 'index.md'

    const routePath = isHome
      ? '/'
      : '/' + pageData.relativePath.replace(/\.md$/, '').replace(/\/index$/, '')
    const canonicalUrl = `${SITE_URL}${routePath}`

    const fullTitle = isHome
      ? fm.title || DEFAULT_TITLE
      : `${fm.title || pageData.title || '细而研之'} · 细而研之 notyetnot`
    const desc = (fm.description as string) || pageData.description || DEFAULT_DESC
    const keywords = (fm.keywords as string) || DEFAULT_KEYWORDS

    head.push(['meta', { name: 'keywords', content: keywords }])
    head.push(['link', { rel: 'canonical', href: canonicalUrl }])
    head.push(['meta', { property: 'og:type', content: isHome ? 'website' : 'article' }])
    head.push(['meta', { property: 'og:title', content: fullTitle }])
    head.push(['meta', { property: 'og:description', content: desc }])
    head.push(['meta', { property: 'og:url', content: canonicalUrl }])
    head.push(['meta', { name: 'twitter:title', content: fullTitle }])
    head.push(['meta', { name: 'twitter:description', content: desc }])

    const jsonLd = isHome
      ? {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: '细而研之 · notyetnot',
          alternateName: 'notyetnot',
          url: SITE_URL,
          inLanguage: 'zh-CN',
          description: desc,
          keywords
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: fm.title || pageData.title,
          description: desc,
          keywords,
          inLanguage: 'zh-CN',
          mainEntityOfPage: canonicalUrl,
          author: {
            '@type': 'Organization',
            name: '细而研之 · notyetnot'
          },
          publisher: {
            '@type': 'Organization',
            name: '细而研之 · notyetnot'
          }
        }

    head.push(['script', { type: 'application/ld+json' }, JSON.stringify(jsonLd)])
    return head
  },

  themeConfig: {
    siteTitle: '细而研之',
    nav: [
      { text: '首页', link: '/' },
      { text: '五分钟读懂', link: '/quick' },
      { text: '逐句精读', link: '/close-reading' },
      { text: '图解与证明', link: '/proof' },
      { text: '问答', link: '/qa' },
      { text: '记住它', link: '/remember' },
      { text: '关于', link: '/about' }
    ],

    outline: {
      level: [2, 3],
      label: '本页脉络'
    },

    docFooter: {
      prev: '上一站',
      next: '下一站'
    },

    darkModeSwitchLabel: '昼夜心境',
    lightModeSwitchTitle: '切换为白昼禅境留白',
    darkModeSwitchTitle: '切换为静夜松烟夜读',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '细查全文',
            buttonAriaLabel: '细查全文'
          },
          modal: {
            displayDetails: '显示详情列表',
            resetButtonTitle: '清空查询',
            backButtonTitle: '关闭搜索',
            noResultsText: '未找到相关段落',
            footer: {
              selectText: '前往',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/GOD-OF-PPT/notyetnot' }
    ],

    footer: {
      message: '是非之惑，绵微难见；神清虑静，细而研之。',
      copyright: 'notyetnot · 永嘉玄觉《禅宗永嘉集》“明其是非”段精读'
    }
  }
})
