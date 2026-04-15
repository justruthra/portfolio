import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import { motion } from 'framer-motion'
import { NeuralCore } from '../3D/NeuralCore'
import { MousePointer2, ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { MagneticButton } from './MagneticButton'



export const Hero = () => {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const height = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(scrollY / height)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden neural-grid pt-20">
      <div className="scanline"></div>

      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0 opacity-40">
        <Canvas shadows gl={{ antialias: true }}>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={75} />
          <NeuralCore scrollProgress={scrollProgress} />
        </Canvas>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="flex flex-col items-start"
        >
          <h1 className="font-black mb-4 flex flex-col tracking-tighter leading-[0.9]">
            <span className="text-5xl md:text-7xl lg:text-8xl text-white whitespace-nowrap">RUTHRA M</span>
            <span className="text-4xl md:text-6xl lg:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple whitespace-nowrap">
              AI DEVELOPER
            </span>
          </h1>
          <p className="text-gray-400 max-w-2xl text-md md:text-lg font-light mb-10 leading-relaxed">
            I specialize in architecting high-performance <span className="text-white">Generative AI</span>, 
            <span className="text-white"> LLM Integrations</span>, and <span className="text-white">Agentic Systems</span>. 
            My expertise includes building scalable <span className="text-white">RAG (Retrieval-Augmented Generation)</span> pipelines, 
            orchestrating <span className="text-white">Multi-Agent Frameworks</span> like AutoGen and LangGraph, 
            and developing full-stack applications with the <span className="text-white">MERN Stack</span> and <span className="text-white">TypeScript</span>. 
            I bridge the gap between deep neural networks and modern, industrial-grade tech.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex gap-6 items-center"
          >
            <MagneticButton>
              <a href="#projects" className="px-6 py-3 bg-accent-cyan text-dark font-bold font-inter text-xs uppercase tracking-[0.2em] hover:bg-white transition-colors flex items-center gap-2">
                View Projects <MousePointer2 size={16} />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a href="#experience" className="px-6 py-3 border border-accent-cyan/30 text-accent-cyan font-bold font-inter text-xs uppercase tracking-[0.2em] hover:bg-accent-cyan/10 transition-colors">
                Experience
              </a>
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="relative h-[500px] md:h-[600px] w-full flex items-center justify-center lg:justify-end lg:pr-10 lg:flex"
        >
          {/* Extremely Minimalist Image Frame without grayscale */}
          <div className="z-20 p-2 bg-dark border border-accent-cyan/20 w-[260px] h-[340px] md:w-[320px] md:h-[420px] rotate-2 hover:rotate-0 transition-transform duration-500 shadow-[0_0_40px_rgba(0,243,255,0.15)] rounded-md">
            <div className="w-full h-full bg-[#111] overflow-hidden flex items-center justify-center relative rounded-md">
              <img
                src="/profile.jpg"
                alt="Ruthra M"
                className="w-full h-full object-cover transition-all duration-700 hover:scale-105 relative z-20"
                onLoad={(e) => { (e.currentTarget.nextSibling as HTMLElement).style.display = 'none'; }}
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
              <span className="absolute inset-x-0 text-center text-accent-cyan/50 text-[10px] uppercase font-inter tracking-[0.2em] px-4 pointer-events-none">
                [IMAGE_ERROR_OR_LOADING]
              </span>
            </div>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-accent-purple/20 blur-[80px] rounded-full pointer-events-none -z-10"></div>
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-accent-cyan/20 blur-[80px] rounded-full pointer-events-none -z-10"></div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-accent-cyan animate-bounce"
      >
        <ChevronDown size={24} />
      </motion.div>
    </section>
  )
}
