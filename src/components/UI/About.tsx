import { motion } from 'framer-motion';

const About = () => {
  const keywords = [
    "Generative AI", "Large Language Models", "Agentic Systems", 
    "RAG Architecture", "MERN Stack", "Python Ecosystem", 
    "TensorFlow", "PyTorch", "Next.js", "Full-Stack Development",
    "System Design", "Cloud Architecture"
  ];

  return (
    <section id="about" className="py-24 px-4 md:px-20 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-sm tracking-[0.5em] uppercase font-bold text-accent-cyan mb-4">Discovery</h2>
            <h3 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
              Pushing the Boundaries of <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple italic">
                Intelligent Automation
              </span>
            </h3>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-light">
              <p>
                I am a dedicated <strong className="text-white">AI Developer</strong> with a passion for building autonomous 
                <strong className="text-white font-medium"> Agentic Systems</strong> that solve complex real-world problems. 
                My focus lies at the intersection of robust engineering and cutting-edge machine learning.
              </p>
              <p>
                With expertise in <strong className="text-white">LLM orchestration</strong> and 
                <strong className="text-white"> Retrieval-Augmented Generation (RAG)</strong>, I design applications that don't just process data, 
                but understand and act upon it. I believe in creating seamless user experiences powered by 
                intelligent backends.
              </p>
              <p>
                As a <strong className="text-white">Full-Stack Engineer</strong>, I leverage the <strong className="text-white">MERN Stack</strong> 
                to build scalable, performant web applications that serve as the interface for my AI models.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 grid grid-cols-2 gap-4"
          >
            {keywords.map((keyword, index) => (
              <div 
                key={index}
                className="p-6 bg-[#0a0a0a] border border-[#1a1a1a] rounded-sm hover:border-accent-cyan/50 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-accent-cyan -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                <span className="text-xs uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors">
                  {keyword}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
