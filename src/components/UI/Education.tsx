import { motion } from 'framer-motion';

export const Education = () => {
  return (
    <section id="education" className="py-20 px-4 md:px-20 bg-dark relative">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between border-t border-b border-gray-900 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-left w-full"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-sm font-bold text-gray-500 uppercase tracking-[0.3em] font-orbitron mb-2">Education</h2>
              <h3 className="text-2xl font-light text-white tracking-widest">B.Sc Computer Science</h3>
            </div>
            
            <div className="text-left md:text-right">
              <p className="text-accent-cyan font-orbitron text-sm uppercase tracking-widest">Pachayappa's College</p>
              <p className="text-gray-500 text-xs mt-1">7.3 CGPA</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
