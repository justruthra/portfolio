import { SmoothScroll } from './components/Layout/SmoothScroll'
import { Hero } from './components/UI/Hero'
import About from './components/UI/About'
import { Experience } from './components/UI/Experience'
import { Projects } from './components/UI/Projects'
import { TechStack } from './components/UI/TechStack'
import { Education } from './components/UI/Education'
import { Contact } from './components/UI/Contact'
import { Footer } from './components/UI/Footer'
import { AIAssistant } from './components/UI/AIAssistant'
import { CustomCursor } from './components/UI/CustomCursor'

import { Navbar } from './components/UI/Navbar'

function App() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      <main className="bg-dark min-h-screen relative">
        <div className="vignette"></div>
        <Hero />
        <About />
        <TechStack />
        <Experience />
        <Projects />
        <Education />
        <Contact />
        <Footer />
        <AIAssistant />
      </main>
    </SmoothScroll>
  )
}

export default App
