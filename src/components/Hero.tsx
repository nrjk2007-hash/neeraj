import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 animate-fade-in">
          John Doe
        </h1>
        <p className="text-2xl md:text-3xl text-slate-600 mb-4 animate-fade-in-delay-1">
          Frontend Developer
        </p>
        <p className="text-lg md:text-xl text-slate-500 mb-12 max-w-2xl mx-auto animate-fade-in-delay-2">
          Crafting beautiful, responsive web experiences with modern technologies
        </p>
        <div className="flex gap-4 justify-center animate-fade-in-delay-3">
          <button
            onClick={() => scrollToSection('projects')}
            className="px-8 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all hover:scale-105"
          >
            View Projects
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-3 border-2 border-slate-900 text-slate-900 rounded-lg hover:bg-slate-900 hover:text-white transition-all hover:scale-105"
          >
            Contact Me
          </button>
        </div>
        <div className="mt-20 animate-bounce">
          <ArrowDown className="mx-auto text-slate-400" size={32} />
        </div>
      </div>
    </section>
  );
}
