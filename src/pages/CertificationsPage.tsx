import { useLanguage } from '../context/LanguageContext'
import Page from '../components/Page'
import Diplomas from '../components/Diplomas'
import Certifications from '../components/Certifications'
import ScrollWords from '../components/ScrollWords'
import ContactBig from '../components/ContactBig'
export default function CertificationsPage() {
  const { t } = useLanguage()
  return <Page path="/certifications"><Diplomas /><Certifications /><div className="hidden md:block"><ScrollWords words={[t('CERTIFIÉ', 'CERTIFIED'), t('FORMATION', 'TRAINING'), t('APPRENTISSAGE', 'LEARNING')]} /></div><ContactBig /></Page>
}
