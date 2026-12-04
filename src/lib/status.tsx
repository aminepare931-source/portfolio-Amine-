import type { Project } from './supabase'

export type StatusKey = 'deployed' | 'in_progress' | 'paused' | 'done'
export function statusMeta(status: Project['status'] | undefined, t: (fr: string, en: string) => string) {
  switch (status) {
    case 'in_progress': return { key: 'in_progress' as StatusKey, label: t('En cours', 'In progress'), dot: '#eab308' }
    case 'paused': return { key: 'paused' as StatusKey, label: t('En pause', 'Paused'), dot: '#f97316' }
    case 'done': return { key: 'done' as StatusKey, label: t('Terminé', 'Done'), dot: '#64748b' }
    default: return { key: 'deployed' as StatusKey, label: t('Déployé', 'Deployed'), dot: '#22c55e' }
  }
}

export function StatusBadge({ status, t, className = '' }: { status: Project['status'] | undefined; t: (fr: string, en: string) => string; className?: string }) {
  const m = statusMeta(status, t)
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line bg-bg/70 backdrop-blur text-[11px] font-mono ${className}`}>
      <span className="relative flex w-2 h-2"><i className="absolute inset-0 rounded-full" style={{ background: m.dot, opacity: m.key === 'in_progress' ? 0.6 : 0 }} /><i className="relative w-2 h-2 rounded-full" style={{ background: m.dot }} /></span>
      {m.label}
    </span>
  )
}
