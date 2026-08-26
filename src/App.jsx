import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'

function App() {
  React.useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      
      <footer className="py-8 text-center text-white/40 text-sm font-ui border-t border-white/10 bg-bg relative z-20">
        <p>&copy; {new Date().getFullYear()} Aryan Nagdev. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
