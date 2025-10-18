import { Code2, Palette, Rocket, Download } from 'lucide-react';

export default function About() {
  const skills = [
    { name: 'React & TypeScript', level: 90, icon: Code2 },
    { name: 'UI/UX Design', level: 85, icon: Palette },
    { name: 'Performance Optimization', level: 80, icon: Rocket },
  ];

  return (
    <section id="about" className="min-h-screen py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-12 text-center">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-64 h-64 mx-auto bg-gradient-to-br from-slate-200 to-slate-300 rounded-full flex items-center justify-center">
              <div className="text-8xl">👨‍💻</div>
            </div>
          </div>

          <div>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              I'm a passionate frontend developer with over 5 years of experience building
              responsive and user-friendly web applications. I specialize in React, TypeScript,
              and modern web technologies.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              My focus is on creating seamless user experiences with clean, maintainable code.
              I believe in continuous learning and staying up-to-date with the latest industry trends.
            </p>

            <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all hover:scale-105">
              <Download size={20} />
              Download Resume
            </button>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Key Skills</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skill) => (
              <div key={skill.name} className="bg-slate-50 p-6 rounded-xl hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-slate-900 text-white rounded-lg">
                    <skill.icon size={24} />
                  </div>
                  <h4 className="font-semibold text-slate-900">{skill.name}</h4>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-slate-900 h-full rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
