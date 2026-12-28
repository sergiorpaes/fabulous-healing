
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import RetreatPopup from './components/RetreatPopup';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Courses from './pages/Courses';
import Products from './pages/Products';
import Blog from './pages/Blog';
import Community from './pages/Community';
import Contact from './pages/Contact';
import { LanguageProvider } from './contexts/LanguageContext';

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow pt-24">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/sobre" element={<About />} />
              <Route path="/servicos" element={<Services />} />
              <Route path="/cursos" element={<Courses />} />
              <Route path="/produtos" element={<Products />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/comunidade" element={<Community />} />
              <Route path="/contato" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
          <RetreatPopup />
        </div>
      </Router>
    </LanguageProvider>
  );
};

export default App;
