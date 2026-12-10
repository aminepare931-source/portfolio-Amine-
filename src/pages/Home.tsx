import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import Manifesto from '../components/Manifesto'
import AboutPhotos from '../components/AboutPhotos'
import Stats from '../components/Stats'
import Services from '../components/Services'
import ProjectStack from '../components/ProjectStack'
import SkillsPinned from '../components/SkillsPinned'
import GithubLive from '../components/GithubLive'
import MotionDesign from '../components/MotionDesign'
import Journey from '../components/Journey'
import Gallery from '../components/Gallery'
import Diplomas from '../components/Diplomas'
import Certifications from '../components/Certifications'
import Testimonials from '../components/Testimonials'
import ContactBig from '../components/ContactBig'
import ScrollWords from '../components/ScrollWords'
import SideDots from '../components/SideDots'
import { DrawDivider } from '../components/SvgBits'
import Seo from '../components/Seo'
import { PAGE_SEO, PERSON_JSONLD } from '../seoRoutes'
import { useLanguage } from '../context/LanguageContext'

const DOTS: [string, string, string][] = [['top', 'Accueil', 'Home'], ['about', 'À propos', 'About'], ['services', 'Services', 'Services'], ['projets', 'Projets', 'Projects'], ['skills', 'Compétences', 'Skills'], ['journey', 'Parcours', 'Journey'], ['certifications', 'Certifications', 'Certifications'], ['galerie', 'Galerie', 'Gallery'], ['contact', 'Contact', 'Contact']]

function More({ to, label }: { to: string; label: string }) {
  return <div className="px-5 sm:px-10 max-w-[1400px] mx-auto -mt-2 sm:-mt-8 mb-6 sm:mb-10 text-right"><Link to={to} className="inline-flex px-6 py-3 rounded-full border border-line font-mono text-xs tracking-widest uppercase hover:border-gold hover:text-gold transition-colors">{label} →</Link></div>
}

export default function Home({ ready }: { ready: boolean }) {
  const { t } = useLanguage()
  return (
    <>
      <Seo path="/" {...PAGE_SEO['/']} jsonLd={PERSON_JSONLD} />
      <SideDots ids={DOTS} />
      <Hero ready={ready} />
      <Ticker />
      <Manifesto />
      <AboutPhotos compact />
      <More to="/a-propos" label={t('Page À propos', 'About page')} />
      <Stats />
      <div className="hidden md:block"><ScrollWords words={[t('SITES WEB', 'WEBSITES'), t('APPLICATIONS', 'APPS'), t('IA', 'AI'), 'MOBILE MONEY']} /></div>
      <Services />
      <div className="hidden md:block"><DrawDivider /></div>
      <ProjectStack />
      <div className="hidden md:block"><ScrollWords words={[t('PROJETS', 'PROJECTS'), t('RÉALISÉS', 'SHIPPED'), t('EN PRODUCTION', 'IN PRODUCTION')]} rev fill /></div>
      <SkillsPinned />
      <GithubLive />
      <MotionDesign />
      <Journey compact />
      <More to="/parcours" label={t('Page Parcours', 'Journey page')} />
      <Diplomas />
      <Certifications compact />
      <More to="/certifications" label={t('Page Certifications', 'Certifications page')} />
      <div className="hidden md:block"><DrawDivider /></div>
      <Gallery compact />
      <More to="/galerie" label={t('Page Galerie', 'Gallery page')} />
      <div className="hidden sm:block"><Testimonials /></div>
      <ContactBig />
    </>
  )
}
