import { defineConfig, type HeadConfig } from 'vitepress'

const SITE_URL = 'https://notnotyes.com'

const DEFAULT_TITLE_ZH = '细而研之 — 永嘉玄觉《禅宗永嘉集》“明其是非”段精读 | notnotyes'
const DEFAULT_DESC_ZH =
  '永嘉玄觉《禅宗永嘉集》“明其是非”段精读：从逐字训诂、表态楼梯到流程图与 Z₂ 数学模型，辨明肯定与否定连绵细微的是非之惑。'
const DEFAULT_KEYWORDS_ZH =
  '细而研之,notnotyes,不不是,永嘉玄觉,禅宗永嘉集,明其是非,是非之惑,神清虑静,表态楼梯,双非,四句,中观四句,Yongjia Xuanjue,tetralemma,double negation'

const DEFAULT_TITLE_EN =
  'notnotyes — Examine It Quietly: Yongjia Xuanjue’s “Clarifying Affirmation and Negation”'
const DEFAULT_DESC_EN =
  'An interactive close reading and Z₂ mathematical model of Tang Chan master Yongjia Xuanjue’s “Clarifying Affirmation and Negation” (明其是非): philology, the Staircase of Stance-Taking, and why negation cannot exit polarity.'
const DEFAULT_KEYWORDS_EN =
  'notnotyes,not not yes,Yongjia Xuanjue,Clarifying Affirmation and Negation,Chan Buddhism,tetralemma,Madhyamaka,double negation,Z2 group polarity,apophatic language,close reading'

export default defineConfig({
  cleanUrls: true,
  appearance: true,
  lastUpdated: false,

  markdown: {
    math: true
  },

  sitemap: {
    hostname: SITE_URL
  },

  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: '细而研之',
      titleTemplate: ':title · 细而研之 notnotyes',
      description: DEFAULT_DESC_ZH,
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
        langMenuLabel: '切换语言',
        darkModeSwitchLabel: '昼夜心境',
        lightModeSwitchTitle: '切换为白昼禅境留白',
        darkModeSwitchTitle: '切换为静夜松烟夜读',
        sidebarMenuLabel: '目录',
        returnToTopLabel: '回到顶部',
        footer: {
          message: '是非之惑，绵微难见；神清虑静，细而研之。',
          copyright: '细而研之 · 永嘉玄觉《禅宗永嘉集》“明其是非”段精读'
        }
      }
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'notnotyes',
      titleTemplate: ':title · notnotyes',
      description: DEFAULT_DESC_EN,
      themeConfig: {
        siteTitle: 'notnotyes · 细而研之',
        nav: [
          { text: 'Home', link: '/en/' },
          { text: '5-Min Guide', link: '/en/quick' },
          { text: 'Close Reading', link: '/en/close-reading' },
          { text: 'Diagrams & Proof', link: '/en/proof' },
          { text: 'Q&A', link: '/en/qa' },
          { text: 'Memorize', link: '/en/remember' },
          { text: 'About', link: '/en/about' }
        ],
        outline: {
          level: [2, 3],
          label: 'On This Page'
        },
        docFooter: {
          prev: 'Previous',
          next: 'Next'
        },
        langMenuLabel: 'Language',
        darkModeSwitchLabel: 'Appearance',
        lightModeSwitchTitle: 'Switch to Zen Daylight',
        darkModeSwitchTitle: 'Switch to Pine-Soot Night',
        sidebarMenuLabel: 'Menu',
        returnToTopLabel: 'Back to top',
        footer: {
          message: 'With a clear spirit and quiet mind, examine it closely.',
          copyright: 'notnotyes · Yongjia Xuanjue’s “Clarifying Affirmation and Negation”'
        }
      }
    }
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#FAF9F6', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#161615', media: '(prefers-color-scheme: dark)' }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/og-card.svg` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${SITE_URL}/og-card.svg` }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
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
    const rel = pageData.relativePath
    const isEn = rel.startsWith('en/')
    const isHome = rel === 'index.md' || rel === 'en/index.md'
    const is404 = rel.includes('404')

    let routePath: string
    if (rel === 'index.md') {
      routePath = '/'
    } else if (rel === 'en/index.md') {
      routePath = '/en/'
    } else {
      routePath = '/' + rel.replace(/\.md$/, '').replace(/\/index$/, '')
    }
    const canonicalUrl = `${SITE_URL}${routePath}`

    const fullTitle = isHome
      ? (fm.title as string) || (isEn ? DEFAULT_TITLE_EN : DEFAULT_TITLE_ZH)
      : isEn
        ? `${(fm.title as string) || pageData.title || 'notnotyes'} · notnotyes`
        : `${(fm.title as string) || pageData.title || '细而研之'} · 细而研之 notnotyes`

    const desc =
      (fm.description as string) ||
      pageData.description ||
      (isEn ? DEFAULT_DESC_EN : DEFAULT_DESC_ZH)
    const keywords =
      (fm.keywords as string) || (isEn ? DEFAULT_KEYWORDS_EN : DEFAULT_KEYWORDS_ZH)

    const siteBrand = isEn ? 'notnotyes · Examine It Quietly' : '细而研之 · notnotyes'
    const ogImageAlt = isEn
      ? 'notnotyes · Examine It Quietly — Yongjia Xuanjue’s Clarifying Affirmation and Negation'
      : '细而研之 · notnotyes — 永嘉玄觉《禅宗永嘉集》“明其是非”段精读'

    head.push(['meta', { name: 'author', content: siteBrand }])
    head.push(['meta', { name: 'keywords', content: keywords }])
    head.push(['link', { rel: 'canonical', href: canonicalUrl }])
    head.push(['meta', { property: 'og:site_name', content: siteBrand }])
    head.push(['meta', { property: 'og:image:alt', content: ogImageAlt }])
    head.push(['meta', { property: 'og:locale', content: isEn ? 'en_US' : 'zh_CN' }])
    head.push(['meta', { property: 'og:locale:alternate', content: isEn ? 'zh_CN' : 'en_US' }])
    head.push(['meta', { property: 'og:type', content: isHome ? 'website' : 'article' }])
    head.push(['meta', { property: 'og:title', content: fullTitle }])
    head.push(['meta', { property: 'og:description', content: desc }])
    head.push(['meta', { property: 'og:url', content: canonicalUrl }])
    head.push(['meta', { name: 'twitter:title', content: fullTitle }])
    head.push(['meta', { name: 'twitter:description', content: desc }])

    if (!is404) {
      const stripped = isEn ? rel.slice(3) : rel
      const zhHref =
        stripped === 'index.md'
          ? `${SITE_URL}/`
          : `${SITE_URL}/${stripped.replace(/\.md$/, '')}`
      const enHref =
        stripped === 'index.md'
          ? `${SITE_URL}/en/`
          : `${SITE_URL}/en/${stripped.replace(/\.md$/, '')}`

      head.push(['link', { rel: 'alternate', hreflang: 'zh-CN', href: zhHref }])
      head.push(['link', { rel: 'alternate', hreflang: 'en', href: enHref }])
      head.push(['link', { rel: 'alternate', hreflang: 'x-default', href: zhHref }])
    }

    const jsonLd = isHome
      ? {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: isEn ? 'notnotyes · Examine It Quietly' : '细而研之 · notnotyes',
          alternateName: isEn ? '细而研之' : 'notnotyes',
          url: canonicalUrl,
          inLanguage: isEn ? 'en-US' : 'zh-CN',
          description: desc,
          keywords
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: (fm.title as string) || pageData.title,
          description: desc,
          keywords,
          inLanguage: isEn ? 'en-US' : 'zh-CN',
          mainEntityOfPage: canonicalUrl,
          author: {
            '@type': 'Organization',
            name: isEn ? 'notnotyes' : '细而研之 · notnotyes'
          },
          publisher: {
            '@type': 'Organization',
            name: isEn ? 'notnotyes' : '细而研之 · notnotyes'
          }
        }

    head.push(['script', { type: 'application/ld+json' }, JSON.stringify(jsonLd)])
    return head
  },

  themeConfig: {
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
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
          },
          en: {
            translations: {
              button: {
                buttonText: 'Search',
                buttonAriaLabel: 'Search'
              },
              modal: {
                displayDetails: 'Display detailed list',
                resetButtonTitle: 'Reset search',
                backButtonTitle: 'Close search',
                noResultsText: 'No matching passages found',
                footer: {
                  selectText: 'Select',
                  navigateText: 'Navigate',
                  closeText: 'Close'
                }
              }
            }
          }
        }
      }
    }
  }
})
