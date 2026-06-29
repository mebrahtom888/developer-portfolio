import { motion } from 'motion/react';
import { GraduationCap, Calendar } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-24 relative z-10">
       <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Education Journey</h2>
            <p className="text-slate-400">My academic background and continuous learning path in 4th year.</p>
          </motion.div>

          <div className="relative border-l-2 border-indigo-500/30 ml-3 md:ml-0 md:pl-0">
             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="relative pl-8 md:pl-0 pb-12"
             >
                {/* Timeline dot */}
                <div className="absolute left-[-9px] md:left-[-9px] top-0 w-4 h-4 rounded-full bg-indigo-500 ring-4 ring-slate-950" />
                
                <div className="md:ml-12 glass p-8 rounded-3xl hover:border-indigo-500/30 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                     <div className="flex items-center gap-3">
                       <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
                         <GraduationCap className="w-6 h-6" />
                       </div>
                       <h3 className="text-2xl font-bold">Software Engineering</h3>
                     </div>
                     <div className="flex items-center gap-2 text-slate-400 font-mono text-sm px-3 py-1 bg-slate-800/50 rounded-full">
                       <Calendar className="w-4 h-4" />
                       Present
                     </div>
                  </div>
                  
                  <h4 className="text-lg text-indigo-300 font-medium mb-4">Mekelle University </h4>
                  
                  <p className="text-slate-400 leading-relaxed">
                    Currently pursuing a rigorous curriculum focused on software architecture, algorithms, database management systems, and modern web application development. Engaging in practical labs and collaborative projects to solidify theoretical concepts with real-world application.
                  </p>
                </div>
             </motion.div>
          </div>
       </div>
    </section>
  );
}
