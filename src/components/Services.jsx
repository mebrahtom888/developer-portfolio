import { motion } from 'motion/react';
import { Layout, Server, FileJson, TabletSmartphone, Globe2 } from 'lucide-react';

const SERVICES = [
  {
    icon: <Globe2 className="w-8 h-8" />,
    title: "Web Development",
    desc: "End-to-end development of modern, fast, and scalable web applications from scratch.",
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    icon: <Layout className="w-8 h-8" />,
    title: "Frontend Development",
    desc: "Building beautiful, interactive, and accessible user interfaces using React and modern CSS.",
    color: "text-indigo-400",
    bg: "bg-indigo-400/10"
  },
  {
    icon: <Server className="w-8 h-8" />,
    title: "Backend Development",
    desc: "Architecting robust server-side logic, database structures, and secure authentication.",
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">What I Do</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Providing comprehensive technical solutions across the entire web development spectrum.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl hover:bg-slate-800/40 transition-colors group"
            >
              <div className={`w-16 h-16 rounded-2xl ${service.bg} ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
