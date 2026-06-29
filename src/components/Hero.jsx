import { motion } from 'motion/react';
import { ArrowDown, Mail, Download } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative pt-20">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center w-full z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-indigo-400 font-mono tracking-wider"
            >
              Helo, my name is
            </motion.p>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-white">
              <span className="block">Mebrahatom.</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mt-2">
                I build for the web.
              </span>
            </h1>
            <h2 className="text-xl md:text-2xl text-slate-400 font-medium max-w-xl leading-relaxed">
              Software Engineering Student & Full Stack Developer
            </h2>
            <p className="text-slate-400 max-w-lg leading-relaxed pt-2">
              Passionate software engineering student focused on building modern web applications, backend systems, and scalable digital solutions.
            </p>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative lg:h-[600px] flex justify-center items-center"
        >
          {/* Decorative geometric shapes substituting avatar/illustration as requested conceptually */}
          <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px]">
            <div className="absolute inset-0 border-2 border-slate-700/50 rounded-full animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-10 border-2 border-indigo-500/20 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border border-slate-700/50 glass p-2 hover:scale-105 transition-transform duration-500">
                {!imgError ? (
                  <img 
                    src="/profile.jpg" 
                    alt="Mebrahatom" 
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover rounded-full"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex flex-col items-center justify-center relative overflow-hidden">
                     <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50" />
                     <code className="text-indigo-300 font-mono text-sm max-w-[200px] text-center mb-4 block">
                       {"{"} 
                       {"\n"} "status": "learning",
                       {"\n"} "image": "upload profile.jpg",
                       {"\n"} "coffee": true
                       {"\n"} {"}"}
                     </code>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2 text-slate-500"
      >
        <span className="text-sm font-mono tracking-widest text-slate-400">SCROLL</span>
        <ArrowDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
}
