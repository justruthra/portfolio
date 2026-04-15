import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Technology", href: "#tech" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "py-4 bg-dark/80 backdrop-blur-md border-b border-white/10" : "py-8 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 relative group overflow-hidden cursor-pointer">
          <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center font-bold text-white text-sm group-hover:border-accent-cyan transition-all duration-500">
            RM
          </div>
          <motion.span 
            className="font-orbitron text-sm tracking-[0.3em] font-medium text-white hidden sm:block mix-blend-difference"
            whileHover={{ scale: 1.05 }}
          >
            RUTHRA M
          </motion.span>
        </div>

        <nav className="flex gap-4 md:gap-8 items-center">
          {navLinks.map((link) => (
            <MagneticButton key={link.name}>
              <a
                href={link.href}
                className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-400 hover:text-accent-cyan transition-colors"
              >
                {link.name}
              </a>
            </MagneticButton>
          ))}
        </nav>

        <div className="hidden flex-row gap-4 md:flex items-center">
          <MagneticButton>
            <a href="https://github.com/justruthra" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <Github size={20} />
            </a>
          </MagneticButton>
          <MagneticButton>
            <a href="https://www.linkedin.com/in/justruthra" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin size={20} />
            </a>
          </MagneticButton>
          <MagneticButton>
            <a href="#contact" className="ml-4 px-4 py-2 border border-accent-cyan/30 text-[10px] font-bold uppercase tracking-widest text-accent-cyan hover:bg-accent-cyan hover:text-dark transition-all rounded-sm">
              Contact
            </a>
          </MagneticButton>
        </div>


      </div>
    </motion.header>
  );
};
