import Image from "next/image";
import { TrendingUp, Calculator, ShieldCheck, FileText } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="relative bg-white py-20 lg:py-28 overflow-hidden border-b border-slate-100">
      <div className="container-content grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative animate-in fade-in slide-in-from-left-6 duration-700">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent-light px-3 py-1.5 rounded-md border border-accent/10">
            Sobre Nosotros
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-6 mb-6 leading-snug tracking-tight">
            Hemos ayudado a numerosas empresas a gestionar y potenciar sus finanzas
          </h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            Nos especializamos en brindar soluciones efectivas y prácticas en la gestión de tu negocio, ofreciendo un servicio integral en temas <strong className="text-navy font-semibold">financieros, contables, administrativos y tributarios</strong> en el Perú.
          </p>
          <p className="text-slate-600 leading-relaxed mb-8">
            Buscamos darte un soporte completo de back office para que te dediques 100% al desarrollo y crecimiento de tu negocio, con la tranquilidad de que tus finanzas están en manos de expertos.
          </p>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 h-10 w-10 bg-accent-light rounded-lg flex items-center justify-center text-accent border border-accent/10">
                <TrendingUp size={20} />
              </div>
              <div>
                <h4 className="text-navy font-bold text-sm">Finanzas Estratégicas</h4>
                <p className="text-slate-500 text-xs mt-1">Planeamiento, flujos de caja y control presupuestal.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 h-10 w-10 bg-accent-light rounded-lg flex items-center justify-center text-accent border border-accent/10">
                <Calculator size={20} />
              </div>
              <div>
                <h4 className="text-navy font-bold text-sm">Contabilidad Confiable</h4>
                <p className="text-slate-500 text-xs mt-1">Registro de información, balances y estados financieros.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 h-10 w-10 bg-accent-light rounded-lg flex items-center justify-center text-accent border border-accent/10">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="text-navy font-bold text-sm">Cumplimiento Tributario</h4>
                <p className="text-slate-500 text-xs mt-1">Declaraciones mensuales, anuales y auditorías.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 h-10 w-10 bg-accent-light rounded-lg flex items-center justify-center text-accent border border-accent/10">
                <FileText size={20} />
              </div>
              <div>
                <h4 className="text-navy font-bold text-sm">Gestión Operativa</h4>
                <p className="text-slate-500 text-xs mt-1">Soporte administrativo integral para tu tranquilidad.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-right-6 duration-700">
          {/* Decorative border accent */}
          <div className="absolute inset-0 border-[8px] border-white/80 rounded-2xl z-10 pointer-events-none" />
          <div className="absolute -inset-1 border border-accent/20 rounded-3xl pointer-events-none" />
          <Image
            src="/about-team.png"
            alt="Equipo GAAF brindando consultoría financiera"
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}
