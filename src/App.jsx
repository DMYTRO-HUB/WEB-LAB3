import { useState } from 'react';

const skills = ["IT-Sales", "JavaScript", "HTML", "CSS", "Tailwind CSS", "React", "Git"];

function App() {
  const [theme, setTheme] = useState('dark');
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <div className={`min-h-screen py-10 px-4 transition-all duration-500 ${
      theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-white'
    }`}>

      <main className={`max-w-4xl mx-auto p-8 rounded-3xl shadow-2xl border transition-all ${
        theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-700'
      }`}>

        {/* Кнопка теми */}
        <div className="flex justify-end mb-6">
          <button
            onClick={toggleTheme}
            className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-full text-xs font-bold transition-all"
          >
            {theme === 'light' ? '🌙 DARK MODE' : '☀️ LIGHT MODE'}
          </button>
        </div>

        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            Муль Дмитро
          </h1>
          <p className="text-slate-500 mt-4 text-xl">Student | IT-Sales</p>
          <div className="flex justify-center gap-3 mt-6">
            <span className="bg-purple-500/10 text-purple-400 px-4 py-1.5 rounded-xl border border-purple-500/20 text-sm font-semibold">📍 Львів</span>
            <span className="bg-pink-500/10 text-pink-400 px-4 py-1.5 rounded-xl border border-pink-500/20 text-sm font-semibold">🎓 НУЛП</span>
          </div>
        </header>

        {/* Про мене */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-purple-400 mb-4 italic">👤 Про мене</h2>
          <p className={`text-lg leading-relaxed ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
            Я студент НУ "Львівська Політехніка". Початківець у сфері IT, цікавлюся IT-sales напрямом та веб-розробкою.
          </p>
        </section>

        {/* Навички */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-purple-400 mb-4 italic">🛠️ Навички</h2>
          <div className="flex flex-wrap gap-3">
            {skills.map(skill => (
              <span key={skill} className={`px-4 py-2 rounded-xl border font-bold text-sm transition-all hover:-translate-y-1 ${
                theme === 'light'
                  ? 'bg-purple-50 border-purple-100 text-purple-600'
                  : 'bg-slate-800 border-slate-700 text-purple-300'
              }`}>
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Освіта та Досвід */}
        <section className="mb-10 grid md:grid-cols-2 gap-6">
          <div className={`p-6 rounded-2xl border ${theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-800/40 border-slate-700'}`}>
            <h3 className="text-xl font-bold text-purple-400 mb-2">🎓 Освіта</h3>
            <p className="font-bold">НУ "Львівська Політехніка"</p>
            <p className="text-sm text-slate-500">Початківець у сфері IT</p>
          </div>
          <div className={`p-6 rounded-2xl border ${theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-800/40 border-slate-700'}`}>
            <h3 className="text-xl font-bold text-pink-400 mb-2">📚 Розвиток</h3>
            <p className="font-bold">IT Academy</p>
            <p className="text-sm text-slate-500">Курси IT-Sales</p>
          </div>
        </section>

        {/* Контакти */}
        <section className="mt-10 text-center">
          <h2 className="text-2xl font-bold text-purple-400 mb-6">📩 Контакти</h2>
          <div className="flex justify-center gap-6">
            <a href="mailto:muldmitro@gmail.com" className="text-slate-500 hover:text-purple-400 transition-colors">📧 Email</a>
            <a href="#" className="text-slate-500 hover:text-purple-400 transition-colors">💬 Telegram</a>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-slate-800 text-center">
          <p className="text-slate-500 text-xs font-semibold">© 2026 Муль Дмитро</p>
        </footer>

      </main>
    </div>
  );
}

export default App;