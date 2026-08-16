import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Journey from './components/Journey.jsx';
import Goals from './components/Goals.jsx';
import Content from './components/Content.jsx';
import BrandStatement from './components/BrandStatement.jsx';
import Contact from './components/Contact.jsx';
import CV from './components/CV.jsx';
import Footer from './components/Footer.jsx';
import { LocaleProvider } from './i18n.jsx';

function getInitialTheme() {
  if (typeof window === 'undefined') {
    return 'light';
  }

  const savedTheme = window.localStorage.getItem('theme');
  if (savedTheme) {
    return savedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const isCvPage =
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('cv') === '1';

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <LocaleProvider>
    {isCvPage ? <CV /> : <div className="min-h-screen overflow-hidden bg-slate-50 text-slate-800 transition-colors duration-300 dark:bg-night dark:text-slate-100">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Journey />
        <Goals />
        <Content />
        <BrandStatement />
        <Contact />
      </main>
      <Footer />
    </div>}
    </LocaleProvider>
  );
}
