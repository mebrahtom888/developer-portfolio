import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/50 backdrop-blur-lg relative z-10 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
        
        <p className="flex items-center gap-1">
          Built with <span className="text-white font-medium">React</span> & <span className="text-white font-medium hover:text-sky-400 transition-colors">Tailwind CSS</span>
        </p>
        <div className="flex gap-4">
          <a href="#about" className="hover:text-indigo-400 transition-colors">About</a>
          <a href="#projects" className="hover:text-indigo-400 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-indigo-400 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
