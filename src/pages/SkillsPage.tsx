import { useLanguage } from '../context/LanguageContext'
import Page from '../components/Page'
import SkillsRows from '../components/SkillsRows'
import SkillsPinned from '../components/SkillsPinned'
import GithubLive from '../components/GithubLive'
import ScrollWords from '../components/ScrollWords'
import ContactBig from '../components/ContactBig'
export default function SkillsPage() {
  const { t } = useLanguage()
  return <Page path="/competences"><SkillsPinned /><div className="hidden md:block"><ScrollWords words={['REACT', 'NODE.JS', 'SUPABASE', 'PYTHON', t('IA', 'AI')]} rev /></div><div className="hidden md:block"><SkillsRows /></div><GithubLive /><ContactBig /></Page>
}
