import { motion } from 'framer-motion';

const stack = [
  { category: "Languages", items: ["Python", "JavaScript", "TypeScript"] },
  { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB Atlas"] },
  { category: "Frontend", items: ["React.js", "Tailwind CSS", "Ant Design", "Three.js"] },
  { 
    category: "AI & Tools", 
    items: [
      "LLM Integration", "GPT-4 & Gemini Pro", "Prompt Engineering", 
      "RAG Pipelines", "Vector Databases", "OpenAI API", "AI Automation"
    ] 
  },
];

export const TechStack = () => {
  return (
    <section id="tech" className="py-32 px-4 md:px-20 bg-dark relative">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-2 uppercase text-white tracking-widest font-orbitron">
            AI Integrations & Core Engine
          </h2>
          <div className="w-12 h-1 bg-accent-cyan opacity-80"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {stack.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8, ease: "easeOut" }}
              className="flex flex-col"
            >
              <h3 className="text-accent-cyan font-orbitron text-xs tracking-[0.2em] mb-8 uppercase opacity-80">
                {group.category}
              </h3>
              <ul className="space-y-5">
                {group.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-gray-400 group">
                    <div className="w-1 h-1 bg-gray-600 group-hover:bg-accent-cyan transition-colors duration-500 rounded-full"></div>
                    <span className="text-sm font-light group-hover:text-white transition-colors duration-500 tracking-wide">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
