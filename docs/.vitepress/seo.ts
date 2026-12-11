import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import type { HeadConfig, PageData } from 'vitepress'

interface FaqEntry {
  question: string
  answer: string
}

const origin = 'https://pasteq.iofree.xyz'
const route = (file: string) => '/' + file.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')

export function pageHead(page: PageData, srcDir: string): HeadConfig[] {
  if (page.isNotFound || page.relativePath === '404.md') {
    return [['meta', { name: 'robots', content: 'noindex, follow' }]]
  }

  const english = page.relativePath.startsWith('en/')
  const source = page.relativePath.replace(/^en\//, '')
  const url = origin + route(page.relativePath)
  const title = `${page.title} - PasteQ`
  const image = `${origin}/images/screenshots/clipboard-launcher-social-${english ? 'en' : 'zh'}.png`
  const imageAlt = english ? 'PasteQ clipboard history and Mac app launcher, with support for Mac and iOS' : 'PasteQ 剪贴板与 Mac 应用启动器，支持 Mac 与 iOS'
  const head: HeadConfig[] = [
    ['link', { rel: 'canonical', href: url }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'PasteQ' }],
    ['meta', { property: 'og:title', content: title }],
    ['meta', { property: 'og:description', content: page.description }],
    ['meta', { property: 'og:url', content: url }],
    ['meta', { property: 'og:locale', content: english ? 'en_US' : 'zh_CN' }],
    ['meta', { property: 'og:image', content: image }],
    ['meta', { property: 'og:image:width', content: '2880' }],
    ['meta', { property: 'og:image:height', content: '1800' }],
    ['meta', { property: 'og:image:alt', content: imageAlt }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: title }],
    ['meta', { name: 'twitter:description', content: page.description }],
    ['meta', { name: 'twitter:image', content: image }],
    ['meta', { name: 'twitter:image:alt', content: imageAlt }],
  ]

  // Only advertise language alternatives that actually exist.
  if (existsSync(resolve(srcDir, source)) && existsSync(resolve(srcDir, 'en', source))) {
    head.push(
      ['link', { rel: 'alternate', hreflang: 'zh-CN', href: origin + route(source) }],
      ['link', { rel: 'alternate', hreflang: 'en-US', href: origin + route('en/' + source) }],
      ['link', { rel: 'alternate', hreflang: 'x-default', href: origin + route(source) }],
      ['meta', { property: 'og:locale:alternate', content: english ? 'zh_CN' : 'en_US' }],
    )
  }

  // Pages can expose visible Q&A as FAQPage structured data through frontmatter.
  const faq = page.frontmatter?.faq as FaqEntry[] | undefined
  const faqPage = Array.isArray(faq) && faq.length > 0 ? {
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  } : undefined

  const data = source === 'index.md' ? {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: 'PasteQ',
        url: `${origin}/`,
        inLanguage: ['zh-CN', 'en-US'],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${origin}/#app`,
        name: 'PasteQ',
        url,
        description: page.description,
        image: `${origin}/images/app-icon.png`,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'macOS, iOS, iPadOS',
        downloadUrl: `https://apps.apple.com/${english ? '' : 'cn/'}app/id6443971843`,
        featureList: english
          ? ['Mac app launcher with name, pinyin and initials search', 'Customizable launcher shortcut and search scopes on Mac', 'Mac clipboard history search', 'Source app filters on Mac and synced records on iOS', 'User-triggered text and link capture with Shortcuts and iPhone Back Tap', 'Pin and custom groups', 'iCloud sync', 'iPhone snippet keyboard without Allow Full Access']
          : ['支持名称、拼音与首字母搜索的 Mac 应用启动器', 'Mac 启动器快捷键与扫描范围设置', 'Mac 剪贴板历史搜索', 'Mac 与 iOS 同步记录的来源应用筛选', '通过快捷指令与 iPhone 轻点背面主动收集文本和链接', 'Pin 与自定义分组', 'iCloud 同步', '无需完全访问的 iPhone 常用文本快捷键盘'],
      },
    ],
  } : {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: english ? 'Home' : '首页', item: `${origin}/${english ? 'en/' : ''}` },
          { '@type': 'ListItem', position: 2, name: page.title, item: url },
        ],
      },
      ...(faqPage ? [faqPage] : []),
    ],
  }

  head.push(['script', { type: 'application/ld+json' }, JSON.stringify(data).replace(/</g, '\\u003c')])

  return head
}
