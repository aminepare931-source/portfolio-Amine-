import { useLanguage } from '../context/LanguageContext'
export default function Testimonials() {
  const { t } = useLanguage()
  return (
    <section className="px-5 sm:px-10 py-8 sm:py-16 max-w-[1100px] mx-auto text-center">
      <div className="font-mono text-xs tracking-[0.25em] uppercase text-gold mb-4">— {t('Avis clients', 'Client feedback')}</div>
      <h2 className="font-display font-bold tracking-tighter text-4xl sm:text-6xl mb-8">{t("Ce qu'on en dit", 'What people say')}<span className="text-gold">.</span></h2>
      <div className="rounded-[28px] border border-dashed border-line py-14 px-6 font-serif italic text-xl sm:text-2xl text-muted">
        {t('Les premiers avis clients apparaîtront ici dès les prochains projets livrés.', 'The first client testimonials will appear here as soon as upcoming projects are delivered.')}
      </div>
    </section>
  )
}
