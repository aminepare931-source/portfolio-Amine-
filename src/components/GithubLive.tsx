import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'

const USER = 'aminepare931-source'
interface Repo { id: number; name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; forks_count: number }
const COL: Record<string, string> = { TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572A5', HTML: '#e34c26', CSS: '#563d7c', PHP: '#4F5D95', Go: '#00ADD8', 'C++': '#f34b7d', Shell: '#89e051' }

export default function GithubLive() {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const [repos, setRepos] = useState<Repo[] | null>(null)
  const [err, setErr] = useState(false)
  useEffect(() => {
    fetch(`https://api.github.com/users/${USER}/repos?sort=updated&per_page=6`).then((r) => { if (!r.ok) throw 0; return r.json() }).then((d) => setRepos(Array.isArray(d) ? d.slice(0, 6) : [])).catch(() => setErr(true))
  }, [])
  useLayoutEffect(() => {
    if (prefersReduced() || !repos?.length) return
    const ctx = gsap.context(() => { gsap.from('.gh-c', { y: 50, opacity: 0, stagger: 0.08, duration: 0.7, scrollTrigger: { trigger: root.current, start: 'top 75%' } }) }, root)
    return () => ctx.revert()
  }, [repos])
  if (err || (repos && !repos.length)) return null
  return (
    <section ref={root} className="px-5 sm:px-10 py-10 sm:py-20 max-w-[1400px] mx-auto">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <h2 className="font-display font-bold tracking-tighter leading-[0.9] text-[clamp(40px,7vw,100px)]">{t('Sur', 'On')} <span className="accent-serif">GitHub</span></h2>
        <a href={`https://github.com/${USER}`} target="_blank" rel="noreferrer" className="font-mono text-sm text-gold">@{USER} ↗</a>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {(repos || []).map((r, i) => (
          <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer" className={`gh-c group rounded-3xl border border-line bg-bg2/50 p-5 sm:p-6 hover:border-gold/60 transition-colors flex-col justify-between min-h-[120px] sm:min-h-[170px] ${i > 2 ? 'hidden sm:flex' : 'flex'}`}>
            <div><div className="font-display font-bold text-xl group-hover:text-gold transition-colors">{r.name}</div><p className="text-sm text-muted mt-2 line-clamp-2">{r.description || t('Pas de description', 'No description')}</p></div>
            <div className="flex items-center gap-4 mt-5 font-mono text-xs text-muted">
              {r.language && <span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-full" style={{ background: COL[r.language] || '#8fa3c7' }} />{r.language}</span>}
              <span>★ {r.stargazers_count}</span><span>⑂ {r.forks_count}</span>
            </div>
          </a>
        ))}
        {!repos && [0, 1, 2].map((k) => <div key={k} className="rounded-3xl border border-line bg-bg2/40 min-h-[170px] animate-pulse" />)}
      </div>
    </section>
  )
}
