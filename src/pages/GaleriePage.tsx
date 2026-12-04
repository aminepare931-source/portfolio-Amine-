import Page from '../components/Page'
import Gallery from '../components/Gallery'
import ScrollWords from '../components/ScrollWords'
import ContactBig from '../components/ContactBig'
export default function GaleriePage() {
  return <Page path="/galerie"><Gallery /><div className="hidden md:block"><ScrollWords words={['PORTRAITS', 'BOBO-DIOULASSO', 'BURKINA FASO']} rev /></div><ContactBig /></Page>
}
