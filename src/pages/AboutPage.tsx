import Page from '../components/Page'
import AboutPhotos from '../components/AboutPhotos'
import Manifesto from '../components/Manifesto'
import Stats from '../components/Stats'
import ScrollWords from '../components/ScrollWords'
import ContactBig from '../components/ContactBig'
export default function AboutPage() {
  return <Page path="/a-propos"><Manifesto /><AboutPhotos /><div className="hidden md:block"><ScrollWords words={['DÉVELOPPEUR', 'CRÉATEUR', 'AUTODIDACTE']} /></div><Stats /><ContactBig /></Page>
}
