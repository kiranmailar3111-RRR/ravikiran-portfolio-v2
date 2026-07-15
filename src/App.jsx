import { useState, useCallback } from 'react'
import Preloader from './components/Preloader'
import ThreeBackground from './components/ThreeBackground'
import CursorGlow from './components/CursorGlow'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BigMarquee from './components/BigMarquee'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'

import Contact from './components/Contact'
import Footer from './components/Footer'
import LiveSites from './components/LiveSites'

export default function App() {
  const [booted, setBooted] = useState(false)
  const onDone = useCallback(() => setBooted(true), [])

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {!booted && <Preloader onDone={onDone} />}
      <ThreeBackground />
      <CursorGlow />
      <Navbar />
      <main className={booted ? 'site-in' : 'site-hidden'}>
        <Hero />
        <BigMarquee items={['FULL STACK DEVELOPER', 'LARAVEL', 'REACT.JS', 'WORDPRESS']} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <LiveSites />
      
        <BigMarquee items={["LET'S BUILD TOGETHER", 'OPEN TO WORK', 'BENGALURU']} reverse />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}