import { useEffect } from 'react'
import { SITE, PAGE_SEO_EN } from '../seoRoutes'
import { useLanguage } from '../context/LanguageContext'

export default function Seo({ title: t0, description: d0, path, jsonLd }: { title: string; description: string; path: string; jsonLd?: object }) {
  const { lang } = useLanguage()
  const en = lang === 'en' ? PAGE_SEO_EN[path] : undefined
  const title = en?.title || t0
  const description = en?.description || d0
  useEffect(() => {
    const prev = document.title
    document.title = title
    const set = (sel: string, attr: string, val: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(sel)
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, sel.match(/"(.+)"/)![1]); document.head.appendChild(el) }
      el.setAttribute('content', val)
    }
    set('meta[name="description"]', 'name', description)
    set('meta[property="og:title"]', 'property', title)
    set('meta[property="og:description"]', 'property', description)
    set('meta[property="og:url"]', 'property', SITE + path)
    set('meta[name="twitter:title"]', 'name', title)
    set('meta[name="twitter:description"]', 'name', description)
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link) }
    link.href = SITE + path
    let ld: HTMLScriptElement | null = null
    if (jsonLd) { ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.textContent = JSON.stringify(jsonLd); document.head.appendChild(ld) }
    return () => { document.title = prev; ld?.remove() }
  }, [title, description, path, jsonLd])
  return null
}
