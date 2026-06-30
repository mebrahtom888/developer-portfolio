import { motion } from 'motion/react';
import { Terminal, Code2, Database } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold">About Me</h2>
            <div className="h-[1px] bg-slate-700/50 flex-grow max-w-xs" />
          </div>
          
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-slate-300 text-lg leading-relaxed"
          >
            <p>
              Hello! I'm Mebrahatom, a passionate Software Engineering student with an insatiable curiosity for how things work under the hood. My journey in tech started with a simple HTML file and has evolved into building complete full-stack web applications.
            </p>
            <p>
              Currently, I'm focusing my studies on both frontend and backend technologies, bridging the gap between beautiful user interfaces and robust, scalable server architectures. I enjoy solving complex logic problems just as much as pushing pixels perfectly.
            </p>
            <p>
               My career goal is to become a versatile Full Stack Developer who creates digital solutions that provide genuine value to users while maintaining clean, maintainable codebases.
            </p>
            
            <div className="pt-6 grid grid-cols-2 gap-4">
              <div className="glass p-4 rounded-xl">
                <p className="font-display font-bold text-3xl text-indigo-400 mb-1">3+</p>
                <p className="text-sm text-slate-400">Years Coding</p>
              </div>
              <div className="glass p-4 rounded-xl">
                <p className="font-display font-bold text-3xl text-purple-400 mb-1">15+</p>
                <p className="text-sm text-slate-400">Projects Built</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid gap-6"
          >
            {[
              {
                icon: <Code2 className="w-6 h-6 text-indigo-400" />,
                title: 'Frontend Development',
                desc: 'Crafting responsive, interactive, and accessible user interfaces.'
              },
              {
                icon: <Terminal className="w-6 h-6 text-purple-400" />,
                title: 'Backend Systems',
                desc: 'Designing RESTful APIs and managing database architectures.'
              },
              {
                icon: <Database className="w-6 h-6 text-pink-400" />,
                title: 'Full Stack Architecture',
                desc: 'Connecting the dots between client, server, and database.'
              }
            ].map((item, i) => (
              <div key={i} className="glass p-6 rounded-2xl hover:-translate-y-1 duration-300 transition-transform cursor-default group">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-800/50 rounded-lg group-hover:bg-slate-800 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
