import { motion } from 'motion/react';
import { Mail, MapPin, Send, Github, Linkedin, Send as TelegramIcon } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold">Get In Touch</h2>
            <div className="h-[1px] bg-slate-700/50 flex-grow max-w-xs" />
          </div>
          <p className="text-slate-400 font-mono">{" Let's build something together"}</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <p className="text-lg text-slate-300 leading-relaxed">
              I'm currently looking for new opportunities and my inbox is always open. Whether you have a question, a project proposal, or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 glass rounded-2xl">
                <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Email Me</p>
                  <a href="mailto:mebrahatomgebrehiwetriva@gmail.com" className="font-medium hover:text-indigo-400 transition-colors">mebrahatomgebrehiwetriva@gmail.com</a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-4 glass rounded-2xl">
                <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Location</p>
                  <p className="font-medium">addise Abeba, Ethiopia</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-sm text-slate-400 mb-4 uppercase tracking-wider font-semibold">Socials</p>
              <div className="flex gap-4">
                {[
                  { icon: <Github className="w-5 h-5"/>, href: "#", bg: "bg-slate-800", hover: "hover:bg-indigo-500" },
                  { icon: <Linkedin className="w-5 h-5"/>, href: "#", bg: "bg-blue-900/50", hover: "hover:bg-blue-500" },
                  { icon: <TelegramIcon className="w-5 h-5"/>, href: "#", bg: "bg-sky-900/50", hover: "hover:bg-sky-500" }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.href}
                    className={`w-12 h-12 flex items-center justify-center rounded-xl ${social.bg} overflow-hidden group transition-all duration-300 hover:-translate-y-1`}
                  >
                    <div className={`w-full h-full flex items-center justify-center transition-colors duration-300 ${social.hover} group-hover:text-white`}>
                       {social.icon}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

         
        </div>
      </div>
    </section>
  );
}
