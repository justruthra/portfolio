import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bot, Sparkles } from 'lucide-react';

export const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute bottom-20 right-0 w-[340px] bg-[#0a0a0a]/90 backdrop-blur-xl border border-[#222] p-6 rounded-2xl text-white shadow-2xl overflow-hidden"
          >
            {/* Top decorative gradient line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent opacity-50"></div>
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-accent-cyan/10 border border-accent-cyan/20">
                  <Bot className="text-accent-cyan" size={16} />
                  <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#0a0a0a]"></div>
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-wide text-white">Ask AI</h4>
                  <p className="text-[10px] text-[#888] font-inter uppercase tracking-widest">Ruthra AI Model v2.0</p>
                </div>
              </div>
            </div>
            
            <div className="bg-[#111] border border-[#222] p-4 rounded-xl mb-6">
              <p className="text-xs text-gray-300 leading-relaxed font-light">
                Hello! I am Ruthra's virtual AI assistant. How can I help you explore his portfolio today?
              </p>
            </div>

            <div className="space-y-2">
              <div className="bg-transparent p-3 rounded-xl border border-[#333] hover:border-accent-cyan hover:bg-accent-cyan/5 transition-all duration-300 cursor-pointer flex items-center gap-3 group">
                <Sparkles size={14} className="text-[#888] group-hover:text-accent-cyan transition-colors" />
                <span className="text-xs text-gray-400 group-hover:text-white transition-colors">What are Ruthra's top skills?</span>
              </div>
              <div className="bg-transparent p-3 rounded-xl border border-[#333] hover:border-accent-cyan hover:bg-accent-cyan/5 transition-all duration-300 cursor-pointer flex items-center gap-3 group">
                <Sparkles size={14} className="text-[#888] group-hover:text-accent-cyan transition-colors" />
                <span className="text-xs text-gray-400 group-hover:text-white transition-colors">Tell me about his AI Projects.</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 shadow-xl ${
          isOpen 
            ? 'bg-[#111] text-white border border-[#333] rotate-90' 
            : 'bg-accent-cyan text-dark hover:scale-110 active:scale-95 shadow-[0_0_20px_rgba(0,243,255,0.4)]'
        }`}
      >
        {isOpen ? <X size={20} /> : (
          <div className="relative flex items-center justify-center w-full h-full">
            <Sparkles size={20} className="relative z-10" />
            <div className="absolute inset-0 rounded-full animate-ping opacity-20 bg-dark"></div>
          </div>
        )}
      </button>
    </div>
  );
};
