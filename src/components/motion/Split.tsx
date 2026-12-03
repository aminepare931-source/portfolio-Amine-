import { ElementType } from 'react'

/** Découpe un texte en mots masqués ; animer ensuite `.w-in` (yPercent 110 → 0). */
export default function Split({ text, as: Tag = 'span', className = '' }: { text: string; as?: ElementType; className?: string }) {
  return (
    <Tag className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="w-mask" aria-hidden>
          <span className="w-in">{w}&nbsp;</span>
        </span>
      ))}
    </Tag>
  )
}
