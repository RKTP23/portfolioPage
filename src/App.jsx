import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Hero from './components/Hero/Hero';
import Footer from './components/Layout/Footer';
import Navbar from './components/Layout/Navbar';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import { contactContent, navigationLinks, siteMeta } from './data/siteContent';

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return null;
}

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects variant="highlight" />
      <Contact />
    </>
  );
}

function ProjectsPage() {
  return (
    <>
      <section className="subpage-hero section-shell">
        <div className="section-label">Selected work</div>
        <h1>Projects that blend Salesforce rigor, backend depth, and AI-led product thinking.</h1>
        <p>
          From self-hosted mobile apps to platform-native Salesforce builds, each project reflects
          end-to-end ownership with practical engineering choices.
        </p>
      </section>
      <Projects variant="full" />
      <Contact />
    </>
  );
}

function App() {
  return (
    <div className="app-shell">
      <ScrollToTop />
      <Navbar links={navigationLinks} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer meta={siteMeta} contact={contactContent} />
    </div>
  );
}

export default App;
