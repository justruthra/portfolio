import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-20 px-4 md:px-20 bg-dark border-t border-gray-900">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-black mb-2 tracking-tighter">RUTHRA<span className="text-accent-cyan"> M</span></h2>
          <p className="text-gray-500 text-sm max-w-sm">
            Forging advanced AI systems & neural web experiences. <br />
            © 2026 RUTHRA M. All rights reserved.
          </p>
        </div>

        <div className="flex gap-6">
          <a 
            href="https://github.com/justruthra" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 bg-white/5 border border-white/10 rounded-full hover:border-accent-cyan transition-colors group"
          >
            <Github className="text-gray-400 group-hover:text-accent-cyan transition-colors" size={24} />
          </a>
          <a 
            href="https://www.linkedin.com/in/justruthra" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 bg-white/5 border border-white/10 rounded-full hover:border-accent-cyan transition-colors group"
          >
            <Linkedin className="text-gray-400 group-hover:text-accent-cyan transition-colors" size={24} />
          </a>
          <a 
            href="mailto:justruthra@gmail.com" 
            className="p-3 bg-white/5 border border-white/10 rounded-full hover:border-accent-cyan transition-colors group"
          >
            <Mail className="text-gray-400 group-hover:text-accent-cyan transition-colors" size={24} />
          </a>
        </div>

        <button 
          onClick={scrollToTop}
          className="group flex flex-col items-center gap-2"
        >
          <div className="p-3 bg-accent-cyan/10 rounded-full group-hover:bg-accent-cyan group-hover:text-dark transition-all">
            <ArrowUp size={20} />
          </div>
          <span className="text-[10px] font-orbitron text-gray-400 uppercase tracking-widest">Warp Up</span>
        </button>
      </div>
    </footer>
  );
};
