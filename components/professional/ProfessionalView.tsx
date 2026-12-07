import Navbar from '../Navbar';
import Footer from '../Footer';
import Hero from './Hero';
import Skills from './Skills';
import Projects from './Projects';
import Achievements from './Achievements';
import Education from './Education';
import Contact from './Contact';
import CertificateModal from './CertificateModal';

export default function ProfessionalView() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 btn-primary">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Skills />
        <Projects />
        <Achievements />
        <Education />
        <Contact />
      </main>
      <Footer />
      <CertificateModal />
    </>
  );
}
