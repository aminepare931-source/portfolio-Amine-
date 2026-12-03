import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import Manifesto from '../components/Manifesto'
import AboutPhotos from '../components/AboutPhotos'
import Gallery from '../components/Gallery'
import GithubLive from '../components/GithubLive'
import Testimonials from '../components/Testimonials'
import MotionDesign from '../components/MotionDesign'
import Stats from '../components/Stats'
import Services from '../components/Services'
import ProjectStack from '../components/ProjectStack'
import SkillsRows from '../components/SkillsRows'
import Journey from '../components/Journey'
import ContactBig from '../components/ContactBig'
import Seo from '../components/Seo'
import { PAGE_SEO, PERSON_JSONLD } from '../seoRoutes'

export default function Home({ ready }: { ready: boolean }) {
  return (
    <>
      <Seo path="/" {...PAGE_SEO['/']} jsonLd={PERSON_JSONLD} />
      <Hero ready={ready} />
      <Ticker />
      <Manifesto />
      <AboutPhotos />
      <Stats />
      <Services />
      <ProjectStack />
      <SkillsRows />
      <GithubLive />
      <MotionDesign />
      <Journey />
      <Gallery />
      <Testimonials />
      <ContactBig />
    </>
  )
}
