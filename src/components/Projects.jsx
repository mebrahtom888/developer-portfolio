import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

const PROJECTS = [
  {
    title: 'Student Management System',
    description: 'A comprehensive academic record management application built to streamling university administration processes.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    color: 'from-blue-500 to-indigo-500'
  },
  {
    title: 'Crop Recommendation',
    description: 'An agricultural platform utilizing specific dataset logic to recommend optimal crops based on soil and climate conditions.',
    tech: ['REST API', 'JavaScript', 'react', 'express.js'],
    color: 'from-emerald-500 to-teal-500'
  },
  {
    title: 'Modern E-commerce',
    description: 'Fully responsive online storefront with cart functionality, product filtering, and simulated checkout flows.',
    tech: ['React', 'Tailwind CSS', 'Context API'],
    color: 'from-pink-500 to-rose-500'
  },
  {
    title: 'Task Management App',
    description: 'A productivity tool with drag-and-drop kanban boards, real-time updates, and user authentication.',
    tech: ['React', 'Firebase', 'Tailwind'],
    color: 'from-purple-500 to-fuchsia-500'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold">Featured Projects</h2>
            <div className="h-[1px] bg-slate-700/50 flex-grow max-w-xs" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group glass rounded-3xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 flex flex-col"
            >
              <div className={`h-48 w-full bg-gradient-to-br ${project.color} opacity-80 group-hover:opacity-100 transition-opacity flex items-center justify-center`}>
                <span className="text-white font-display font-bold text-3xl opacity-50 mix-blend-overlay">PROJECT</span>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-slate-400 mb-6 leading-relaxed flex-grow">
                  {project.description}
                </p>
                <div className="mb-8 flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-mono rounded-full bg-slate-800 text-slate-300 border border-slate-700/50">
                      {t}
                    </span>
                  ))}
                </div>
                
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
