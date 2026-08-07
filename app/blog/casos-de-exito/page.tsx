import Link from "next/link";
import { TrendingUp, BarChart3, ShieldCheck, Check, ArrowRight } from "lucide-react";

interface CaseStudy {
  title: string;
  sector: string;
  metric: string;
  metricLabel: string;
  challenge: string;
  solution: string;
  result: string;
  iconName: "financiero" | "contable" | "marcas";
}

const caseStudiesData: CaseStudy[] = [
  {
    title: "Control de costos y optimización de caja para empresa de transportes",
    sector: "Transporte y Logística",
    metric: "+18% Liquidez",
    metricLabel: "En menos de 6 meses",
    challenge: "Incertidumbre constante en la caja de la empresa. Las adquisiciones de repuestos y activos se realizaban sin planeamiento, generando recurrentes tensiones de liquidez al cierre de mes.",
    solution: "Implementamos presupuestos operativos anuales, flujos de caja proyectados semanales y un control estricto de antigüedad de saldos en cuentas por cobrar.",
    result: "Se incrementó la liquidez disponible en un 18%, eliminando la dependencia de sobregiros bancarios de corto plazo y mejorando la rentabilidad operativa.",
    iconName: "financiero",
  },
  {
    title: "Reestructuración contable y planeamiento tributario de distribuidora",
    sector: "Distribución y Comercio",
    metric: "-12% Impuestos",
    metricLabel: "Ahorro fiscal legal anual",
    challenge: "La empresa experimentaba un crecimiento de facturación pero sufría multas recurrentes de la SUNAT por errores en la clasificación contable y presentación de PDTs a destiempo.",
    solution: "Regularizamos y depuramos cuentas de balances, implementamos políticas de control interno para la facturación y diseñamos un planeamiento tributario preventivo.",
    result: "Ahorro legal del 12% en impuestos declarados mediante correcta aplicación de escudos fiscales y eliminación al 100% de multas y fiscalizaciones.",
    iconName: "contable",
  },
  {
    title: "Registro de marca y expansión de franquicia para cadena gastronómica",
    sector: "Gastronomía y Franquicias",
    metric: "Registro Exitoso",
    metricLabel: "Protección INDECOPI lograda",
    challenge: "La empresa deseaba abrir locales franquiciados en provincias, pero su nombre comercial original tenía oposiciones de competidores y no estaba protegido legalmente.",
    solution: "Realizamos una auditoría de viabilidad de marcas, representamos a la cadena en el litigio de oposición ante INDECOPI y estructuramos legalmente los contratos de franquicia.",
    result: "Registro oficial de la marca otorgado por INDECOPI, permitiendo el otorgamiento seguro de 3 nuevas franquicias durante el primer año.",
    iconName: "marcas",
  }
];

const iconMap = {
  "financiero": TrendingUp,
  "contable": BarChart3,
  "marcas": ShieldCheck,
};

export default function CasosDeExitoPage() {
  return (
    <div className="bg-slate-50/50 min-h-screen">
      <section className="relative bg-navy text-white py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark to-navy" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/15 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative container-content text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
            Casos de Éxito
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-6 mb-4 tracking-tight">
            Impacto Real en Empresas Peruanas
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Conoce cómo acompañamos a nuestros socios corporativos a alcanzar sus metas financieras, reducir costos y operar en total cumplimiento normativo.
          </p>
        </div>
      </section>

      <section className="container-content py-16 lg:py-24">
        <div className="flex flex-col gap-16 max-w-5xl mx-auto">
          {caseStudiesData.map((study, idx) => {
            const Icon = iconMap[study.iconName];
            return (
              <div
                key={idx}
                className="bg-white border border-slate-100 rounded-3xl p-8 sm:p-12 shadow-sm hover:shadow-xl transition-all duration-300 grid lg:grid-cols-[1.3fr_0.7fr] gap-12 items-center"
              >
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold bg-accent-light text-accent px-3 py-1 rounded-md border border-accent/10">
                      {study.sector}
                    </span>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold text-navy tracking-tight leading-tight">
                    {study.title}
                  </h3>

                  <div className="flex flex-col gap-4 text-sm text-slate-600">
                    <div>
                      <h4 className="font-bold text-navy text-xs uppercase tracking-wider mb-1.5">El Desafío:</h4>
                      <p className="leading-relaxed">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-navy text-xs uppercase tracking-wider mb-1.5">Nuestra Solución:</h4>
                      <p className="leading-relaxed">{study.solution}</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-navy text-xs uppercase tracking-wider mb-1.5 flex gap-2 items-center">
                        <Check size={16} className="text-accent" /> Resultado:
                      </h4>
                      <p className="leading-relaxed">{study.result}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 text-center flex flex-col justify-center items-center h-full gap-4">
                  <div className="h-12 w-12 bg-white rounded-xl flex items-center justify-center text-accent shadow-sm border border-slate-100/50">
                    <Icon size={24} />
                  </div>
                  <div>
                    <p className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
                      {study.metric}
                    </p>
                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mt-1.5">
                      {study.metricLabel}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-navy text-white py-16 text-center overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark to-navy" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative container-content max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4 tracking-tight">
            ¿Quieres ser nuestro próximo caso de éxito?
          </h2>
          <p className="text-slate-300 text-base leading-relaxed mb-8 max-w-xl">
            Permítenos evaluar las finanzas y la contabilidad de tu empresa. Agenda hoy mismo una asesoría personalizada sin costo.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 bg-accent hover:bg-teal-600 text-white font-bold px-8 py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 group"
          >
            Agendar Asesoría Gratuita
            <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
