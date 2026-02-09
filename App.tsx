
import React from 'react';
import { QUESTIONS, GLOSSARY } from './constants';
import QuestionCard from './components/QuestionCard';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar / Header */}
      <header className="bg-gray-900 text-white shadow-xl py-12 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 opacity-10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500 opacity-10 rounded-full -ml-24 -mb-24"></div>
        
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <div className="inline-block bg-indigo-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            Recurso Educativo
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 flex items-center justify-center gap-4">
            <i className="fas fa-shield-alt text-indigo-400"></i>
            Estudio de iptables
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-light">
            Guía práctica para dominar la configuración de cortafuegos en Linux. Domina las cadenas, targets y filtros esenciales para tu examen de <span className="text-white font-normal">Seguridad Informática</span>.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-5xl mx-auto px-6 py-12 w-full">
        {/* Glossary Sidebar / Quick Info */}
        <section className="mb-12">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/3 text-center md:text-left">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Conceptos Clave</h2>
              <p className="text-gray-500 text-sm">Resumen rápido de los términos fundamentales usados en esta guía.</p>
            </div>
            <div className="md:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-4">
              {GLOSSARY.map((item, idx) => (
                <div key={idx} className="group relative">
                  <div className="font-bold text-indigo-600 border-b border-indigo-100 pb-1 mb-1">{item.term}</div>
                  <div className="text-[11px] text-gray-400 italic leading-tight group-hover:text-gray-600 transition-colors">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Questions Grid */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px bg-gray-200 flex-grow"></div>
            <span className="text-gray-400 uppercase text-xs font-bold tracking-widest">Ejercicios de Examen</span>
            <div className="h-px bg-gray-200 flex-grow"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {QUESTIONS.map((q) => (
              <QuestionCard key={q.id} question={q} />
            ))}
          </div>
        </section>

        {/* Pro Tip Section */}
        <section className="mt-16 bg-gray-800 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center gap-6">
          <div className="bg-yellow-400 text-gray-900 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 transform -rotate-6">
            <i className="fas fa-star"></i>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">Pro Tip: Gestión de Reglas</h3>
            <p className="text-gray-400 text-sm">
              Recuerda que iptables procesa las reglas en orden secuencial. Si una regla superior coincide, la acción se ejecuta y no se evalúan las siguientes. Usa <code className="bg-gray-700 px-1 rounded text-yellow-400">iptables -L -v -n</code> para listar tus reglas con detalles técnicos y numéricos.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 border-t border-gray-200 py-8 px-6 text-center text-gray-500 text-sm">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; 2024 • Guía de Estudio de Seguridad Informática</p>
          <div className="flex gap-4">
            <span className="hover:text-indigo-600 cursor-help flex items-center gap-1">
              <i className="fas fa-book"></i> Referencia Manual
            </span>
            <span className="hover:text-indigo-600 cursor-help flex items-center gap-1">
              <i className="fas fa-user-graduate"></i> Preparación Examen
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
