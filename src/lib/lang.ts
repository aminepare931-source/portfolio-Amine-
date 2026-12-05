import type { Project } from './supabase'

// Le langage est lu dans les tags du projet (le premier qui correspond).
// Les sites en HTML/CSS/JS "pur" sont regroupés sous JavaScript.
export const LANGS: { key: string; label: string; color: string; match: string[] }[] = [
  { key: 'js', label: 'JavaScript', color: '#f7df1e', match: ['javascript', 'js', 'html', 'html/css/js', 'css', 'node', 'node.js', 'nodejs', 'vanilla'] },
  { key: 'ts', label: 'TypeScript', color: '#3178c6', match: ['typescript', 'ts', 'react', 'next', 'next.js', 'vite'] },
  { key: 'py', label: 'Python', color: '#4b8bbe', match: ['python', 'py', 'flask', 'django', 'fastapi'] },
  { key: 'php', label: 'PHP', color: '#8892bf', match: ['php', 'laravel'] },
  { key: 'other', label: 'Autres', color: '#8fa3c7', match: [] },
]

export function getLang(p: Project) {
  const tags = (p.tags || []).map((x) => x.toLowerCase().trim())
  for (const tag of tags) {
    const l = LANGS.find((l) => l.match.includes(tag))
    if (l) return l
  }
  return LANGS[LANGS.length - 1]
}

export function groupByLang(list: Project[]) {
  return LANGS.map((l) => ({ lang: l, items: list.filter((p) => getLang(p).key === l.key) })).filter((g) => g.items.length)
}
