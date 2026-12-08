import { useLanguage } from '../context/LanguageContext'
import Page from '../components/Page'
import AboutPhotos from '../components/AboutPhotos'
import Manifesto from '../components/Manifesto'
import Stats from '../components/Stats'
import ScrollWords from '../components/ScrollWords'
import ContactBig from '../components/ContactBig'
export default function AboutPage() {
  const { t } = useLanguage()
  return <Page path="/a-propos"><Manifesto /><AboutPhotos /><div className="hidden md:block"><ScrollWords words={[t('DÉVELOPPEUR', 'DEVELOPER'), t('CRÉATEUR', 'CREATOR'), t('AUTODIDACTE', 'SELF-TAUGHT')]} /></div><Stats /><ContactBig /></Page>
}
