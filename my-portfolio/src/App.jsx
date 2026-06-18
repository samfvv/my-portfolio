import NavBar from './components/navbar'
import Hero from './components/hero'
import About from './components/about';
import Experience from './components/experience'
import Projects from './components/projects'
import Contact from './components/contact'

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(135deg,#F3EFFE_0%,#FDFBFE_100%)] text-slate-dark">
      {/* shared gradient spots */}
      <div className="pointer-events-none fixed -top-60 -right-60 h-[650px] w-[650px] rounded-full bg-purple-500/30 blur-[140px]" />
      <div className="pointer-events-none fixed -bottom-40 -left-40 h-[650px] w-[650px] rounded-full bg-violet-500/20 blur-[140px]" />

      <div className="relative z-10">
        <NavBar />

        <main className="pt-[20px]">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Contact />
        </main>
      </div>
    </div>
  )
}

export default App