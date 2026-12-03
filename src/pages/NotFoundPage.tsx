import { Link } from 'react-router-dom'
export default function NotFoundPage() {
  return <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center"><img src="/assets/avatar/think.webp" alt="" className="w-48" /><div className="font-display font-bold text-[clamp(80px,20vw,240px)] leading-none tracking-tighter outline-text">404</div><Link to="/" className="px-7 py-4 rounded-full bg-gold text-bg font-bold">← Accueil</Link></div>
}
