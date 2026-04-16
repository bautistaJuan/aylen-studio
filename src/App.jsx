import React from 'react';

// Secciones del componente modularizadas para facilidad de lectura
const Navbar = () => (
  <nav className="flex justify-between items-center py-4 px-6 md:px-12 bg-white/90 backdrop-blur-md sticky top-0 z-40 border-b border-rose-50">
    <div className="text-2xl font-serif text-rose-900 font-bold tracking-tight">Aylen Beauty</div>
    <div className="flex gap-4">
      <a href="#servicios" className="text-sm font-medium text-rose-600 hover:text-rose-800 transition-colors hidden sm:block">Servicios</a>
      <a href="#contacto" className="text-sm font-medium text-rose-600 hover:text-rose-800 transition-colors">Contacto</a>
    </div>
  </nav>
);

const Hero = () => (
  <header className="relative bg-rose-50 px-6 py-20 text-center md:py-32 overflow-hidden flex flex-col items-center">
    {/* Fondo decorativo */}
    <div className="absolute top-0 left-0 w-full h-full opacity-30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-rose-200 via-transparent to-transparent pointer-events-none"></div>
    
    <div className="z-10 max-w-3xl mx-auto space-y-6 flex flex-col items-center">
      <span className="text-sm uppercase tracking-widest text-rose-600 font-bold md:text-base">
        Estudio & Academia • José C. Paz
      </span>
      <h1 className="text-4xl md:text-6xl font-serif text-neutral-900 leading-tight">
        Aprendé manicura o reservá <br className="hidden md:block"/> tu turno en José C. Paz
      </h1>
      <p className="text-lg text-neutral-600 md:text-xl md:px-12">
        En Aylen Beauty transformamos tu estilo. Separa tu turno de manera ágil y asegura atención de calidad premium.
      </p>
      <div className="pt-6 w-full flex flex-col sm:flex-row justify-center gap-4">
        <a 
          href="https://wa.me/5491100000000?text=Hola!%20Quiero%20reservar%20un%20turno" 
          target="_blank" 
          rel="noreferrer" 
          className="bg-rose-600 text-white w-full sm:w-auto px-8 py-4 rounded-full text-lg font-semibold hover:bg-rose-700 transition-all shadow-lg shadow-rose-600/30 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
        >
          Reservar turno
        </a>
        <a 
          href="https://wa.me/5491100000000?text=Hola!%20Quiero%20ver%20la%20info%20de%20los%20cursos" 
          target="_blank" 
          rel="noreferrer" 
          className="bg-white text-rose-600 border-2 border-rose-600 w-full sm:w-auto px-8 py-4 rounded-full text-lg font-semibold hover:bg-rose-50 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
        >
          Ver cursos
        </a>
      </div>
    </div>
  </header>
);

const Process = () => (
  <section className="py-16 px-6 md:px-12 bg-white" id="proceso">
    <div className="max-w-5xl mx-auto text-center">
      <h2 className="text-2xl md:text-3xl font-serif text-neutral-900 mb-10">Es muy simple atenderte con nosotras</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        {/* Línea conectora solo visible en desktop */}
        <div className="hidden md:block absolute top-[23px] left-[15%] w-[70%] h-[2px] bg-rose-100 z-0"></div>
        
        <div className="flex flex-col items-center relative z-10">
          <div className="w-12 h-12 bg-rose-50 border-2 border-rose-200 text-rose-600 rounded-full flex items-center justify-center font-bold text-xl mb-4 shadow-sm">1</div>
          <h3 className="font-semibold text-lg text-rose-900">Escribís por WhatsApp</h3>
          <p className="text-neutral-600 text-sm mt-2 max-w-[200px]">Hacés clic en nuestros botones para contactarnos.</p>
        </div>
        <div className="flex flex-col items-center relative z-10">
          <div className="w-12 h-12 bg-rose-50 border-2 border-rose-200 text-rose-600 rounded-full flex items-center justify-center font-bold text-xl mb-4 shadow-sm">2</div>
          <h3 className="font-semibold text-lg text-rose-900">Elegís servicio o curso</h3>
          <p className="text-neutral-600 text-sm mt-2 max-w-[200px]">Te asesoramos sobre la mejor opción para vos.</p>
        </div>
        <div className="flex flex-col items-center relative z-10">
          <div className="w-12 h-12 bg-rose-50 border-2 border-rose-200 text-rose-600 rounded-full flex items-center justify-center font-bold text-xl mb-4 shadow-sm">3</div>
          <h3 className="font-semibold text-lg text-rose-900">Confirmás tu turno</h3>
          <p className="text-neutral-600 text-sm mt-2 max-w-[200px]">Aseguramos tu lugar y te esperamos en el estudio.</p>
        </div>
      </div>
    </div>
  </section>
);

const Services = () => {
  const list = [
    { name: 'Uñas Acrílicas', price: 'Consultar', desc: 'Súper duraderas y elegantes, diseño a elección con materiales importados.' },
    { name: 'Esmaltado Semipermanente', price: 'Consultar', desc: 'Brillo intacto por más de 15 días, ideal para el día a día.' },
    { name: 'Lifting de Pestañas', price: 'Consultar', desc: 'Resalta tu mirada de manera natural con productos cruelty-free.' },
    { name: 'Perfilado de Cejas', price: 'Consultar', desc: 'Diseño estratégico para lograr el marco perfecto en tu rostro.' }
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-stone-50" id="servicios">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-rose-600 font-semibold tracking-widest text-sm uppercase">Atención en Estudio</span>
          <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mt-2 mb-4">Nuestros Servicios</h2>
          <p className="text-neutral-600 w-full max-w-lg mx-auto">
            Trabajamos con dedicación en cada detalle para que tu experiencia sea única.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {list.map((s, i) => (
            <div key={i} className="group p-6 md:p-8 rounded-2xl bg-white border border-rose-100/50 hover:shadow-xl hover:shadow-rose-100/60 transition duration-300 flex flex-col h-full">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-rose-900">{s.name}</h3>
                <span className="text-sm font-semibold bg-rose-50 border border-rose-100 px-3 py-1 rounded-full text-rose-600 shadow-sm">{s.price}</span>
              </div>
              <p className="text-neutral-600 text-sm mt-2 leading-relaxed mb-6 flex-grow">{s.desc}</p>
              <a 
                href={`https://wa.me/5491100000000?text=Hola!%20Quiero%20reservar%20un%20turno%20para%20${encodeURIComponent(s.name)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full text-center py-3 rounded-xl bg-orange-50 text-rose-600 font-semibold hover:bg-rose-600 hover:text-white transition-colors border border-rose-100"
              >
                Reservar por WhatsApp
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Academy = () => (
  <section className="py-24 px-6 md:px-12 bg-neutral-900 text-white relative">
    <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-8 relative z-10">
      <span className="text-rose-400 font-semibold tracking-widest text-sm uppercase">Cursos Profesionales</span>
      <h2 className="text-4xl md:text-5xl font-serif max-w-2xl">Aprendé desde cero y empezá a generar ingresos</h2>
      
      <ul className="text-left text-neutral-300 space-y-4 md:text-lg bg-neutral-800/50 p-6 rounded-2xl border border-neutral-700 w-full max-w-md">
        <li className="flex items-start gap-3">
          <span className="text-rose-400 font-bold">✓</span> 
          <span>Material de práctica incluido</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-rose-400 font-bold">✓</span> 
          <span>Modalidad online o presencial</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-rose-400 font-bold">✓</span> 
          <span>Seguimiento post-curso asegurado</span>
        </li>
      </ul>

      <div className="pt-2 w-full flex justify-center">
         <a 
          href="https://wa.me/5491100000000?text=Hola!%20Quiero%20información%20sobre%20los%20cursos" 
          target="_blank" 
          rel="noreferrer" 
          className="bg-white text-neutral-900 w-full sm:w-auto px-10 py-4 rounded-full text-lg font-semibold hover:bg-rose-50 transition-all shadow-lg shadow-white/10 hover:scale-[1.02] active:scale-95"
        >
          Quiero información del curso
        </a>
      </div>
    </div>
  </section>
);

const TikTokCarousel = () => {
  const videos = [
    { title: "Antes y después uñas", bg: "bg-rose-200" },
    { title: "Proceso de lifting", bg: "bg-rose-300" },
    { title: "Resultado final clienta", bg: "bg-rose-400" },
    { title: "Esmaltado perfecto", bg: "bg-rose-200" }
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-white overflow-hidden border-t border-rose-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-4">Mirá mis trabajos en TikTok</h2>
          <p className="text-neutral-600">Videos reales, resultados reales</p>
        </div>
        
        {/* Carrusel (Scroll horizontal en mobile, Grid en desktop) */}
        <div className="flex overflow-x-auto gap-4 pb-8 snap-x snap-mandatory md:grid md:grid-cols-4 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden">
          {videos.map((v, i) => (
            <div key={i} className="min-w-[200px] w-[200px] md:w-auto h-[350px] rounded-2xl relative overflow-hidden group snap-center shrink-0 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              {/* Card visual simulando cover de TikTok */}
              <div className={`w-full h-full ${v.bg} flex items-center justify-center`}>
                <svg className="w-12 h-12 text-white/50 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </div>
              <div className="absolute bottom-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-medium text-sm drop-shadow-md">{v.title}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center flex justify-center">
          <a 
            href="https://tiktok.com/@aylenbeauty" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-neutral-800 transition-colors shadow-lg hover:scale-105 active:scale-95"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.37-1.16 4.74-2.95 6.22-1.79 1.48-4.25 2.14-6.52 1.77-2.27-.37-4.32-1.8-5.46-3.79-1.13-1.99-1.28-4.43-.37-6.57.91-2.14 2.82-3.83 5.06-4.48 2.24-.65 4.76-.23 6.67 1.05v-4.14c-1.04-.32-2.13-.42-3.21-.36-1.94.11-3.83.99-5.18 2.4-1.35 1.42-2.02 3.4-2.07 5.37-.05 1.97.52 3.96 1.79 5.43 1.27 1.47 3.12 2.36 5.09 2.5 1.97.13 3.96-.39 5.5-1.57 1.54-1.18 2.5-2.99 2.66-4.96.11-2.09.05-4.18.06-6.27-.01-3.26-.01-6.52-.01-9.78Z"/></svg>
            Ver más en TikTok
          </a>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Luciana G.", text: "Excelente atención y los materiales duran un montón. ¡El estudio es divino! Súper recomendada." },
    { name: "Camila R.", text: "Hice el curso de esculpidas y en un mes ya estaba trabajando. Explica con muchísima paciencia." },
    { name: "Sofía M.", text: "El lifting me duró mes y medio literal. Súper profesional." }
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-serif text-center text-neutral-900 mb-12">Lo que dicen nuestras clientas</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((t, i) => (
             <div key={i} className="bg-rose-50/50 p-6 rounded-2xl shadow-sm border border-rose-100 flex flex-col gap-4 hover:-translate-y-1 transition duration-300">
               <div className="flex text-yellow-400 text-lg">★★★★★</div>
               <p className="text-neutral-600 italic text-sm leading-relaxed">"{t.text}"</p>
               <p className="text-rose-900 font-semibold text-sm mt-auto">- {t.name}</p>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => (
  <section className="py-20 px-6 md:px-12 bg-rose-600 text-white text-center">
    <div className="max-w-3xl mx-auto space-y-8">
      <h2 className="text-3xl md:text-5xl font-serif leading-tight">Reservá tu turno o <br className="hidden md:block"/> empezá tu curso hoy</h2>
      <p className="text-rose-100 text-lg max-w-xl mx-auto">
        No dejes para mañana lo que te hará brillar hoy. Contáctanos por WhatsApp y asegurá tu lugar.
      </p>
      <div className="pt-4 flex justify-center">
        <a 
            href="https://wa.me/5491100000000?text=Hola!%20Quiero%20reservar%20un%20turno%20o%20empezar%20un%20curso" 
            target="_blank" 
            rel="noreferrer" 
            className="inline-block bg-white text-rose-600 w-full sm:w-auto px-10 py-4 rounded-full text-lg font-bold hover:bg-neutral-50 transition-all shadow-xl hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2"
        >
          Hablemos por WhatsApp
        </a>
      </div>
    </div>
  </section>
);

const FloatingWhatsApp = () => (
   <a 
    href="https://wa.me/5491100000000" 
    target="_blank" 
    rel="noreferrer" 
    className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-2xl shadow-green-500/40 hover:scale-110 active:scale-95 transition-all z-50 flex items-center justify-center group"
    aria-label="Contactar por WhatsApp"
   >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.88-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
      </svg>
   </a>
);

const Footer = () => (
  <footer className="bg-white py-12 border-t border-rose-100 text-center" id="contacto">
    <div className="max-w-4xl mx-auto px-6">
      <div className="mb-12 w-full">
         <h4 className="font-serif text-xl text-rose-900 mb-6 font-bold">¿Dónde nos encontramos?</h4>
         <div className="w-full h-[250px] md:h-[350px] rounded-2xl overflow-hidden border border-rose-100 shadow-md">
           <iframe 
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d105151.7891823015!2d-58.8475283431698!3d-34.508537675124036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bc997dbe226e63%3A0xe8c13032d8de45bc!2sJos%C3%A9%20C.%20Paz%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar" 
             width="100%" 
             height="100%" 
             style={{border:0}} 
             allowFullScreen="" 
             loading="lazy" 
             referrerPolicy="no-referrer-when-downgrade"
           ></iframe>
         </div>
         <p className="text-neutral-500 text-sm mt-4">Atendemos de forma exclusiva con turno previo.</p>
      </div>
      <h3 className="text-2xl font-serif text-rose-900 mb-2 font-bold">Aylen Beauty</h3>
      <p className="text-neutral-500 text-sm mb-6">Estudio & Academia • José C. Paz</p>
      <p className="text-sm text-neutral-400">© {new Date().getFullYear()} Aylen Beauty. Todos los derechos reservados.</p>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="font-sans text-neutral-900 bg-white selection:bg-rose-200 selection:text-rose-900 scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <Process />
        <Services />
        <Academy />
        <TikTokCarousel />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
