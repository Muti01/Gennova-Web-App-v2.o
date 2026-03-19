
import React, { useState } from 'react';
import { ShieldCheck, ChevronRight, Sparkles, Microscope } from 'lucide-react';
import ComplianceModal from './ComplianceModal';

const BiotechAuthority: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  return (
    <section className="py-12 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Banner de Autoridad - Estilo Estratégico Whoop */}
        <div className="relative bg-gennova-surface border border-white/10 rounded-[2.5rem] p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 md:gap-12 overflow-hidden shadow-2xl">
          
          {/* Luz de fondo sutil */}
          <div className="absolute -left-20 -top-20 w-64 h-64 bg-gennova-gold/10 blur-[100px] rounded-full pointer-events-none"></div>

          {/* Imagen del Kit / Producto (Izquierda) con Animaciones */}
          <div className="w-full md:w-64 h-64 rounded-3xl overflow-hidden bg-black border border-white/5 shrink-0 relative group animate-float-medium">
            <img 
              src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=800&auto=format&fit=crop" 
              alt="Gennova Precision" 
              className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700 animate-ken-burns"
            />
            
            {/* Capa de Escaneo Biométrico Láser */}
            <div className="absolute inset-0 pointer-events-none z-10">
                <div className="absolute left-0 w-full h-[2px] bg-gennova-gold/40 shadow-[0_0_15px_rgba(229,199,122,0.6)] animate-biometric-scan"></div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
            
            <div className="absolute bottom-4 left-4 flex items-center gap-2 z-20">
                <div className="flex gap-0.5">
                    <div className="w-1.5 h-1.5 bg-black"></div>
                    <div className="w-1.5 h-1.5 bg-red-600"></div>
                    <div className="w-1.5 h-1.5 bg-yellow-400"></div>
                </div>
                <span className="text-[8px] font-mono text-white/50 font-bold uppercase tracking-widest">DE Precision</span>
            </div>
          </div>

          {/* Contenido Central */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <span className="bg-gennova-gold/10 text-gennova-gold text-[10px] font-mono font-bold px-3 py-1 rounded-full border border-gennova-gold/20 uppercase tracking-widest">
                TECNOLOGÍA Y CIENCIA ALEMANA
              </span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-4 leading-[1.1] tracking-tight">
              La ciencia que respalda <span className="text-gennova-gold italic">tu bienestar.</span>
            </h2>
            
            <p className="text-gray-400 text-lg md:text-xl font-light leading-snug max-w-2xl">
              Tecnología epigenética validada globalmente para transformar datos biológicos en decisiones inteligentes. Respaldados por los estándares de Cell Wellbeing y Epixlife.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-8 opacity-40">
                <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-white uppercase tracking-widest">
                    <ShieldCheck size={14} className="text-gennova-gold" /> FDA Registered
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-white uppercase tracking-widest">
                    <Microscope size={14} className="text-gennova-cyan" /> ISO 9001
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-white uppercase tracking-widest">
                    <Sparkles size={14} className="text-white" /> CE Mark
                </div>
            </div>
          </div>

          {/* Botón de Acción (Derecha) */}
          <div className="shrink-0 w-full md:w-auto">
            <button 
              onClick={() => setSelectedCert('sdrive')}
              className="w-full md:w-auto bg-white text-black px-10 py-5 rounded-full font-bold text-xs uppercase tracking-[0.2em] hover:bg-gennova-gold transition-all duration-300 shadow-xl flex items-center justify-center gap-2 group font-mono"
            >
              EXPLORAR
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </div>

      <ComplianceModal 
        isOpen={!!selectedCert} 
        onClose={() => setSelectedCert(null)} 
        certId={selectedCert} 
      />
    </section>
  );
};

export default BiotechAuthority;
