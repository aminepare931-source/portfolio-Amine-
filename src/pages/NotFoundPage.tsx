import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
export default function NotFoundPage() {
  const { t } = useLanguage()
  return <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center"><img src="/assets/avatar/think.webp" alt="" className="w-48" /><div className="font-display font-bold text-[clamp(80px,20vw,240px)] leading-none tracking-tighter outline-text">404</div><Link to="/" className="px-7 py-4 rounded-full bg-gold text-ongold font-bold">← {t('Accueil', 'Home')}</Link></div>
}
