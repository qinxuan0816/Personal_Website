import { useState, useEffect } from 'react';
import Navbar    from './components/Navbar';
import Footer    from './components/Footer';
import Modal     from './components/Modal';
import HomePage  from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import SkillsPage   from './pages/SkillsPage';
import AboutPage    from './pages/AboutPage';
import ContactPage  from './pages/ContactPage';

function App() {
  const [currentPage,  setCurrentPage]  = useState('home');
  const [theme,        setTheme]        = useState('light');
  const [displayName,  setDisplayName]  = useState('Visitor');
  const [modalOpen,    setModalOpen]    = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  function handleToggleTheme() {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  }

  function handleNavigate(page) {
    setCurrentPage(page);
    const main = document.getElementById('main-content');
    if (main) main.focus({ preventScroll: false });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderPage() {
    switch (currentPage) {
      case 'home':     return <HomePage onNavigate={handleNavigate} displayName={displayName} onOpenModal={() => setModalOpen(true)} />;
      case 'projects': return <ProjectsPage />;
      case 'skills':   return <SkillsPage />;
      case 'about':    return <AboutPage />;
      case 'contact':  return <ContactPage />;
      default:         return <HomePage onNavigate={handleNavigate} displayName={displayName} onOpenModal={() => setModalOpen(true)} />;
    }
  }

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main id="main-content" className="page-main" tabIndex={-1}>
        {renderPage()}
      </main>

      <Footer onNavigate={handleNavigate} />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        displayName={displayName}
        onSave={(name) => setDisplayName(name)}
      />
    </>
  );
}

export default App;