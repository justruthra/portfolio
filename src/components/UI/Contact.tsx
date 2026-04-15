import { motion } from 'framer-motion';

export const Contact = () => {
  return (
    <section id="contact" className="py-32 px-4 md:px-20 bg-[#050505] border-t border-[#111]">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <h2 className="text-3xl tracking-[0.4em] uppercase font-bold text-white mb-4">Contact</h2>
        <div className="w-12 h-px bg-[#333] mb-12"></div>
        
        <form 
          action="https://formsubmit.co/justruthra@gmail.com" 
          method="POST" 
          className="w-full flex flex-col gap-6"
        >
          {/* Prevent captcha and redirect settings for smooth UX */}
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_subject" value="New Submission from Portfolio!" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
              type="text" 
              name="name" 
              placeholder="YOUR NAME" 
              required
              className="bg-[#0a0a0a] border border-[#222] p-4 text-xs font-inter uppercase tracking-widest text-white focus:outline-none focus:border-white transition-colors"
            />
            <input 
              type="email" 
              name="email" 
              placeholder="YOUR EMAIL" 
              required
              className="bg-[#0a0a0a] border border-[#222] p-4 text-xs font-inter uppercase tracking-widest text-white focus:outline-none focus:border-white transition-colors"
            />
          </div>
          
          <textarea 
            name="message" 
            placeholder="YOUR MESSAGE" 
            rows={5}
            required
            className="bg-[#0a0a0a] border border-[#222] p-4 text-xs font-inter uppercase tracking-widest text-white focus:outline-none focus:border-white transition-colors resize-none"
          ></textarea>
          
          <button 
            type="submit"
            className="mt-4 px-8 py-4 bg-white text-dark font-bold font-inter text-xs uppercase tracking-[0.2em] hover:bg-gray-200 transition-colors self-center"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};
