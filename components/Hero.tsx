import WhatsAppButton from "./WhatsAppButton";

export default function Hero() {
  return (
    <section className="relative bg-navy overflow-hidden">
      {/* Glow effects for depth */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/15 rounded-full blur-[120px] pointer-events-none -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none -ml-40 -mb-40" />
      
      <div className="absolute inset-0 bg-gradient-to-b from-navy-dark via-navy/95 to-navy/90" />

      <div className="relative container-content grid lg:grid-cols-[1.2fr_0.9fr] gap-12 py-20 lg:py-28 items-center">
        <div className="text-white max-w-xl animate-in fade-in slide-in-from-left-6 duration-700">
          {/* <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-accent/10 text-accent border border-accent/20 mb-6 uppercase tracking-widest">
            Asesoría Financiera en Perú
          </span> */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] mb-6 tracking-tight">
            Asesoría Financiera <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-teal-300">Estratégica</span> para tu Negocio
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed mb-8">
            Contabilidad para micro y pequeñas empresas, auditoría contable, y gestión empresarial. Impulsa el crecimiento de tu negocio con nuestros servicios financieros confiables, transparentes y 100% personalizados.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
              </span>
              <p className="font-semibold text-slate-200">
                Consulta gratuita disponible hoy
              </p>
            </div>
          </div>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
          <WhatsAppButton />
        </div>
      </div>
    </section>
  );
}
