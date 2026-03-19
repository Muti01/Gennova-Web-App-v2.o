
import React, { useRef } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star, Activity } from 'lucide-react';

const REVIEWS = [
  // Existing
  {
    id: 1,
    name: "Andrea R.",
    role: "Ejecutiva, 39 años",
    category: "Energía",
    color: "text-gennova-cyan",
    bg: "bg-gennova-cyan/10",
    border: "border-gennova-cyan/20",
    quote: "Sentía una fatiga crónica que ningún café solucionaba. El test reveló una deficiencia crítica de vitamina B12 y carga electromagnética alta. Ajusté mi entorno y nutrición, y mi energía se duplicó en 3 semanas.",
    metric: "+45% Energía Percibida"
  },
  {
    id: 2,
    name: "Luis M.",
    role: "Crossfit, 28 años",
    category: "Rendimiento",
    color: "text-gennova-gold",
    bg: "bg-gennova-gold/10",
    border: "border-gennova-gold/20",
    quote: "Pensaba que comía sano, pero mis biomarcadores mostraban inflamación por alimentos que creía 'fit'. Al seguir el plan de Gennova, mi recuperación muscular mejoró y bajé un 4% de grasa sin pasar hambre.",
    metric: "-4% Grasa Corporal"
  },
  {
    id: 3,
    name: "María T.",
    role: "Madre, 45 años",
    category: "Sueño",
    color: "text-gennova-success",
    bg: "bg-gennova-success/10",
    border: "border-gennova-success/20",
    quote: "Mi piel y mi sueño eran un desastre. El informe 'Wellness' me mostró problemas de detoxificación. Gennova Coach me guió paso a paso con suplementos precisos. Hoy duermo 7 horas seguidas.",
    metric: "7h Sueño Profundo"
  },
  // New
  {
    id: 4,
    name: "Ricardo V.",
    role: "CEO Tech, 52 años",
    category: "Estrés",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/20",
    quote: "Vivía en 'fight or flight'. El análisis detectó niveles críticos de cortisol y falta de magnesio intracelular. No tomé medicación, solo seguí el protocolo de bio-ritmos de Gennova. Mi claridad mental ha vuelto.",
    metric: "Cortisol Regulado"
  },
  {
    id: 5,
    name: "Sofía L.",
    role: "Instructora Yoga, 31 años",
    category: "Vegano",
    color: "text-green-600",
    bg: "bg-green-600/10",
    border: "border-green-600/20",
    quote: "Como vegana, me preocupaba la absorción de nutrientes. El test confirmó que mi cuerpo no metilaba bien el ácido fólico sintético. Cambié a folato natural sugerido por el Coach AI y mi caída de cabello se detuvo.",
    metric: "Absorción Optimizada"
  },
  {
    id: 6,
    name: "Javier G.",
    role: "Chef, 40 años",
    category: "Microbiota",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
    quote: "La hinchazón era constante. Descubrí que tenía intolerancia a ciertos fenoles y metales pesados por utensilios de cocina. Hice el detox de 90 días y mi digestión es otra. Literalmente me siento más ligero.",
    metric: "Digestión Restaurada"
  },
  {
    id: 7,
    name: "Elena B.",
    role: "Jubilada, 65 años",
    category: "Longevidad",
    color: "text-rose-500",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
    quote: "No busco ser joven, busco estar vital. El informe de 'Age Management' me enseñó a proteger mis telómeros con antioxidantes específicos. Mis amigas dicen que mi piel brilla, pero yo siento que mi mente está más ágil.",
    metric: "-3 Años Edad Bio"
  },
  {
    id: 8,
    name: "Diego F.",
    role: "Triatleta, 29 años",
    category: "Recuperación",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    quote: "Mis tiempos se estancaron. Gennova detectó que mi sistema cardiovascular estaba bajo estrés oxidativo excesivo post-entreno. Ajustamos la carga de polifenoles y rompí mi récord personal en 2 meses.",
    metric: "Récord Personal"
  },
  {
    id: 9,
    name: "Camila P.",
    role: "Estudiante Medicina, 23 años",
    category: "Enfoque",
    color: "text-cyan-600",
    bg: "bg-cyan-600/10",
    border: "border-cyan-600/20",
    quote: "El 'brain fog' no me dejaba estudiar. Resultó ser una acumulación de radiación y falta de hidratación celular, no falta de café. El protocolo de hidratación estructurada cambió mi concentración totalmente.",
    metric: "Enfoque Láser"
  }
];

const Testimonials: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 400;
      current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-32 bg-white relative border-t border-gray-100 overflow-hidden">
        {/* Subtle Background Gradients on White */}
        <div className="absolute left-0 top-1/2 w-96 h-96 bg-gray-50 rounded-full blur-[80px] pointer-events-none -translate-x-1/2"></div>
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-gennova-gold/5 blur-[100px] rounded-full pointer-events-none translate-x-1/3"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div>
                    <span className="text-black font-mono text-[10px] uppercase tracking-[0.4em] mb-4 block flex items-center gap-2 font-bold">
                        <span className="w-2 h-2 rounded-full bg-gennova-gold animate-pulse"></span>
                        EVIDENCIA TANGIBLE
                    </span>
                    <h2 className="text-4xl md:text-6xl font-serif text-black mb-4 leading-[0.95] tracking-tighter">
                        Lo que sucede cuando <br/>
                        <span className="italic text-gennova-gold">dejas de adivinar.</span>
                    </h2>
                    <p className="text-gray-500 text-sm font-sans font-light max-w-md leading-relaxed">
                        Resultados reales de personas que dejaron de adivinar y empezaron a optimizar. Esto es lo que sucede cuando tomas el control.
                    </p>
                </div>
                
                {/* Navigation Controls (Dark on White) */}
                <div className="flex gap-3">
                    <button onClick={() => scroll('left')} className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-black hover:bg-black hover:text-white transition-all active:scale-95 shadow-sm">
                        <ChevronLeft size={20} />
                    </button>
                    <button onClick={() => scroll('right')} className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-black hover:bg-black hover:text-white transition-all active:scale-95 shadow-sm">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            {/* Scrollable Container with Harmonic Spacing */}
            <div 
                ref={scrollRef}
                className="flex gap-8 overflow-x-auto pb-12 pt-4 snap-x snap-mandatory no-scrollbar px-4 sm:px-6 lg:px-8 -mx-4 sm:-mx-6 lg:-mx-8"
            >
                {REVIEWS.map((t, i) => (
                    <div 
                        key={i}
                        className="min-w-[340px] md:min-w-[420px] bg-[#0B0F16] p-10 rounded-[2.5rem] snap-center relative group transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl border border-white/5 flex flex-col justify-between h-[380px] animate-fade-in-up"
                        style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'both' }}
                    >
                        {/* Header: User Profile */}
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-sm font-bold text-white shadow-sm">
                                    {t.name.charAt(0)}
                                </div>
                                <div>
                                    <h5 className="text-white font-bold text-base">{t.name}</h5>
                                    <span className="text-gray-500 text-[10px] font-mono uppercase tracking-widest">{t.role}</span>
                                </div>
                            </div>
                            <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${t.bg} ${t.color}`}>
                                {t.category}
                            </div>
                        </div>

                        {/* Quote */}
                        <div className="relative flex-grow">
                             <Quote className="absolute -top-2 -left-2 text-white/5 w-8 h-8 transform -scale-x-100" />
                             <p className="text-gray-300 text-sm leading-7 font-light relative z-10 pl-2">
                                "{t.quote}"
                             </p>
                        </div>

                        {/* Footer: Metrics */}
                        <div className="border-t border-white/5 pt-6 mt-auto flex items-center justify-between">
                             <div className="flex gap-1">
                                {[1,2,3,4,5].map(s => <Star key={s} size={12} className="text-gennova-gold fill-current" />)}
                             </div>
                             <div className="flex items-center gap-2">
                                <Activity size={14} className={t.color} />
                                <span className={`text-[10px] font-mono font-bold uppercase tracking-widest ${t.color}`}>
                                    {t.metric}
                                </span>
                             </div>
                        </div>
                    </div>
                ))}
                
                {/* Spacer */}
                <div className="min-w-[20px]"></div>
            </div>
        </div>
    </section>
  );
};

export default Testimonials;
