import { motion } from 'framer-motion';

const experiences = [
  {
    title: "AI Developer Intern",
    company: "Market Fuse",
    period: "Sept - Nov 2025",
    description: "Integrated OpenAI/Gemini APIs into production environments. Optimized frontend architectures for high-speed streaming AI responses and real-time data processing.",
    tags: ["OpenAI", "Gemini", "Streaming API", "React"]
  },
  {
    title: "Client Managing Partner",
    company: "Gagner Business Solutions",
    period: "Jan 2023 - Aug 2025",
    description: "Managed technical coordination and built automated data tracking systems. Improved operational efficiency through custom software solutions.",
    tags: ["Business Intelligence", "Automated Tracking", "Management"]
  },
  {
    title: "Technical Data Associate",
    company: "Greater Chennai Corporation",
    period: "Jul 2021 - Dec 2022",
    description: "Managed high-volume administrative datasets with 99% accuracy. Implemented data validation protocols to ensure integrity across municipal systems.",
    tags: ["Data Integrity", "Administrative Systems", "Large Datasets"]
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 px-4 md:px-20 bg-dark relative">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-bold mb-2">EXPERIENCE</h2>
          <div className="w-20 h-1 bg-accent-cyan"></div>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 border-l border-gray-800"
            >
              <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] bg-accent-cyan rounded-full shadow-[0_0_10px_#00f3ff]"></div>
              
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                  <span className="text-accent-cyan font-orbitron text-sm">{exp.company}</span>
                </div>
                <span className="text-gray-500 font-medium">{exp.period}</span>
              </div>
              
              <p className="text-gray-400 mb-6 leading-relaxed max-w-4xl">
                {exp.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {exp.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-gray-900 border border-gray-800 text-xs text-gray-400 font-orbitron uppercase">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
