import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: "AI Resume Analyzer",
    desc: "A qualitative feedback tool powered by Python and OpenAI API, providing deep insights into resume structures and content quality.",
    tech: ["Python", "OpenAI API", "NLP"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    link: "https://github.com/justruthra"
  },
  {
    title: "MERN Sports Management",
    desc: "A comprehensive platform for sports event coordination, built with the full MERN stack, TypeScript, and Ant Design.",
    tech: ["React", "Node.js", "MongoDB", "TypeScript"],
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1605&auto=format&fit=crop",
    link: "https://github.com/justruthra"
  },
  {
    title: "Smart Food Ordering System",
    desc: "Next-gen ordering system featuring an AI-powered recommendation engine to personalize user food choices.",
    tech: ["React", "AI Engine", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    link: "https://github.com/justruthra"
  }
];

const TiltCard = ({ project, index }: { project: any, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
      className="h-full"
    >
      <div className="bg-[#0a0a0a] border border-[#222] p-0 rounded-sm h-full flex flex-col group overflow-hidden hover:border-accent-cyan transition-colors duration-500">
        <div className="w-full h-48 overflow-hidden relative">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/20 to-accent-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
        </div>
        
        <div className="p-8 flex flex-col flex-grow relative z-10 -mt-6">
          <div className="flex-grow">
            <h3 className="text-xl font-bold mb-3 text-white">
              {project.title}
            </h3>
            <p className="text-[#888] text-sm mb-6 leading-relaxed font-light">
              {project.desc}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((t: string) => (
              <span key={t} className="text-[10px] text-[#aaa] font-inter uppercase tracking-widest border border-[#333] px-2 py-1 rounded-sm">
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-6 mt-auto">
            <a href={project.link} target="_blank" className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-[#fff] hover:underline uppercase transition-colors">
              Source <Github size={12} />
            </a>
            <a href="#" className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-[#888] hover:text-white uppercase transition-colors">
              Deploy <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const Projects = () => {
  return (
    <section id="projects" className="py-32 px-4 md:px-20 bg-[#050505] relative border-t border-[#111]">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20 text-center flex flex-col items-center">
          <h2 className="text-3xl tracking-[0.4em] uppercase font-bold text-white mb-2">
            PROJECTS
          </h2>
          <div className="w-12 h-px bg-[#333]"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <TiltCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
