import Navbar from '../Navbar';
import SkipLink from '../SkipLink';
import Footer from '../Footer';
import Hero from './Hero';
import Skills from './Skills';
import Projects from './Projects';
import Achievements from './Achievements';
import Education from './Education';
import Contact from './Contact';
import CertificateModal from './CertificateModal';
import { ScrollProgress } from '@/components/ui/scroll-progress';
import { PageTransition } from '@/components/ui/page-transition';

export default function ProfessionalView() {
  return (
    <>
      <SkipLink />
      <ScrollProgress />
      <Navbar />
      <PageTransition id="main">
        <Hero />
        <Education />
        <Projects />
        <Achievements />
        <Skills />
        <Contact />
      </PageTransition>
      <Footer />
      <CertificateModal />
    </>
  );
}
