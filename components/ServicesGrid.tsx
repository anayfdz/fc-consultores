import { TrendingUp, Calculator, ClipboardCheck, Briefcase, Award, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Asesoría Financiera",
    description:
      "Descubre lo que podemos hacer por ti en el campo financiero: Planeamiento financiero, flujos de caja, presupuestos, análisis de estados financieros y optimización de gastos y procesos.",
    href: "/servicios/asesoria-financiera",
    icon: TrendingUp,
  },
  {
    title: "Asesoría Contable",
    description:
      "Registro de información y análisis, presentación de estados financieros con ratios, PDT's, renta mensual y anual, y política de control interno.",
    href: "/servicios/asesoria-contable",
    icon: Calculator,
  },
  {
    title: "Auditoría Contable",
    description:
      "Revisión y validación de estados financieros, evaluación del cumplimiento contable y tributario en Perú.",
    href: "/servicios/auditoria-contable",
    icon: ClipboardCheck,
  },
  {
    title: "Gestión Empresarial",
    description:
      "Planeamiento financiero y tributario, diagnóstico empresarial y acompañamiento estratégico para el crecimiento de tu negocio.",
    href: "/servicios/gestion-empresarial",
    icon: Briefcase,
  },
  // {
  //   title: "Marcas y Patentes",
  //   description:
  //     "Somos especialistas en la asesoría, preparación y presentación de solicitudes de registro de marcas y patentes.",
  //   href: "/servicios/marcas-patentes",
  //   icon: Award,
  // },
];

export default function ServicesGrid() {
  return (
    <section className="bg-slate-50/50 py-20">
      <div className="relative bg-navy text-white text-center py-20 px-6 overflow-hidden rounded-t-3xl max-w-7xl mx-auto">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark to-navy" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-6 mb-4 tracking-tight">
            Soluciones Financieras a tu Medida
          </h2>
          <p className="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg leading-relaxed">
            Diseñamos nuestros servicios para impulsar el logro de tus objetivos
            financieros y corporativos, operando siempre bajo los más altos
            estándares de ética, confidencialidad y excelencia profesional.
          </p>
        </div>
      </div>

      <div className="container-content py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.href}
                className="group relative bg-white border border-slate-100/80 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full animate-in fade-in slide-in-from-bottom-6 duration-500"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div>
                  {/* Icon wrapper */}
                  <div className="h-12 w-12 bg-accent-light rounded-xl flex items-center justify-center text-accent mb-6 border border-accent/10 transition-transform duration-300 group-hover:scale-110">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-navy mb-3 tracking-tight group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>
                
                <a
                  href={service.href}
                  className="inline-flex items-center gap-2 text-accent font-bold text-sm hover:text-teal-700 transition-colors group/link"
                >
                  Más información
                  <ArrowRight size={15} className="transition-transform duration-200 group-hover/link:translate-x-1" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
