import Page from '../components/Page'
import Journey from '../components/Journey'
import ScrollWords from '../components/ScrollWords'
import ContactBig from '../components/ContactBig'
export default function ParcoursPage() {
  return <Page path="/parcours"><Journey /><div className="hidden md:block"><ScrollWords words={['2023', '2024', '2025', '2026']} /></div><ContactBig /></Page>
}
