import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  TrendingUp,
  Calculator,
  ClipboardCheck,
  Briefcase,
  Award,
  CheckCircle2,
  ArrowLeft,
  PhoneCall,
} from "lucide-react";

const servicesData: Record<
  string,
  {
    title: string;
    subtitle: string;
    description: string;
    iconName:
      | "asesoria-financiera"
      | "asesoria-contable"
      | "auditoria-contable"
      | "gestion-empresarial";
    features: string[];
    whyUs: string[];
  }
> = {
  "asesoria-financiera": {
    title: "Asesoría Financiera",
    subtitle:
      "Optimización, presupuestos y control para el crecimiento sostenible de tu empresa.",
    description:
      "Te ayudamos a estructurar las finanzas de tu negocio para tomar decisiones estratégicas fundamentadas. Nuestro servicio abarca desde el planeamiento financiero básico hasta la modelación avanzada de flujos de caja y control de costos.",
    iconName: "asesoria-financiera",
    features: [
      "Planeamiento y presupuesto financiero anual.",
      "Análisis y control de flujos de caja (Cash Flow) mensual y proyectado.",
      "Evaluación de estados financieros con ratios de liquidez, rentabilidad y endeudamiento.",
      "Optimización de costos operativos y gastos generales.",
      "Evaluación financiera de proyectos de inversión y financiamiento.",
    ],
    whyUs: [
      "Toma de decisiones basadas en datos financieros claros y oportunos.",
      "Mayor visibilidad sobre tu liquidez futura para prevenir problemas de caja.",
      "Identificación de ineficiencias de costos para mejorar los márgenes de ganancia.",
    ],
  },
  "asesoria-contable": {
    title: "Asesoría Contable",
    subtitle:
      "Contabilidad mensual confiable, reportes claros y cumplimiento normativo sin dolores de cabeza.",
    description:
      "Brindamos un servicio de contabilidad externa integral, asegurando el correcto registro de todas tus operaciones comerciales y la oportuna presentación de declaraciones de acuerdo con las normativas contables vigentes en el Perú.",
    iconName: "asesoria-contable",
    features: [
      "Registro contable sistematizado de compras, ventas y movimientos bancarios.",
      "Elaboración de estados financieros mensuales (Balance General y Estado de Resultados).",
      "Determinación y declaración de impuestos mensuales (PDT 621, Plame, etc.).",
      "Declaración jurada anual del Impuesto a la Renta.",
      "Establecimiento y control de políticas contables internas.",
    ],
    whyUs: [
      "Cumplimiento tributario al día, evitando multas y fiscalizaciones de la SUNAT.",
      "Información financiera ordenada y lista para solicitar créditos bancarios.",
      "Atención y asesoría personalizada frente a consultas contables y laborales del día a día.",
    ],
  },
  "auditoria-contable": {
    title: "Auditoría Contable",
    subtitle:
      "Evaluación exhaustiva e independiente de tus procesos contables y tributarios.",
    description:
      "Revisamos tus registros contables y financieros de manera independiente para verificar su exactitud, identificar contingencias tributarias y validar que tus procesos internos cumplan con las NIIF y la regulación nacional.",
    iconName: "auditoria-contable",
    features: [
      "Auditoría preventiva de obligaciones tributarias para mitigar riesgos frente a la SUNAT.",
      "Revisión y examen especial de partidas contables específicas (inventarios, caja, cuentas por cobrar).",
      "Evaluación del sistema de control interno y recomendación de mejoras operativas.",
      "Dictamen de auditoría independiente sobre estados financieros.",
    ],
    whyUs: [
      "Detección oportuna de errores o inconsistencias en los registros contables.",
      "Mayor confianza y credibilidad frente a socios, inversionistas y entidades financieras.",
      "Tranquilidad total respecto al cumplimiento exacto de la normativa tributaria peruana.",
    ],
  },
  "gestion-empresarial": {
    title: "Gestión Empresarial",
    subtitle:
      "Acompañamiento estratégico y diagnóstico empresarial para escalar tu negocio.",
    description:
      "Analizamos tu negocio desde una perspectiva de 360 grados para estructurar sus procesos administrativos y guiar su expansión. Ofrecemos consultoría continua orientada a maximizar la eficiencia y facilitar la delegación operativa.",
    iconName: "gestion-empresarial",
    features: [
      "Diagnóstico y rediseño de procesos administrativos y de back-office.",
      "Planeamiento tributario estratégico para optimizar la carga fiscal legalmente.",
      "Definición y seguimiento de indicadores clave de gestión (KPIs).",
      "Asesoría en la estructuración societaria y organizacional.",
    ],
    whyUs: [
      "Estructuración de procesos que permite al dueño de negocio delegar con seguridad.",
      "Reducción de costos por ineficiencia de tiempos y procesos manuales.",
      "Plan de crecimiento ordenado con objetivos claros de mediano y largo plazo.",
    ],
  },
};

const iconMap = {
  "asesoria-financiera": TrendingUp,
  "asesoria-contable": Calculator,
  "auditoria-contable": ClipboardCheck,
  "gestion-empresarial": Briefcase,
};

export function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug: slug,
  }));
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  const IconComponent = iconMap[service.iconName];

  return (
    <div className="bg-slate-50/50 min-h-screen">
      <section className="relative bg-navy text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark to-navy" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative container-content">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-accent hover:text-white uppercase tracking-widest transition-colors mb-8 group"
          >
            <ArrowLeft
              size={14}
              className="transition-transform group-hover:-translate-x-1"
            />
            Volver al inicio
          </Link>

          <div className="flex flex-col md:flex-row gap-6 md:items-center">
            <div className="h-16 w-16 bg-accent-light rounded-2xl flex items-center justify-center text-accent border border-accent/20 flex-shrink-0">
              <IconComponent size={32} />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                {service.title}
              </h1>
              <p className="text-slate-300 mt-3 text-lg max-w-3xl leading-relaxed">
                {service.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-content py-16 lg:py-24">
        <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-16 items-start">
          <div className="flex flex-col gap-10">
            <div>
              <h2 className="text-2xl font-bold text-navy mb-4">
                ¿En qué consiste el servicio?
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                {service.description}
              </p>
            </div>

            <div className="border-t border-slate-200/60 pt-10">
              <h3 className="text-xl font-bold text-navy mb-6">
                Áreas de Cobertura y Entregables
              </h3>
              <ul className="grid sm:grid-cols-1 gap-4">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <CheckCircle2
                      size={20}
                      className="text-accent flex-shrink-0 mt-0.5"
                    />
                    <span className="text-slate-600 text-sm leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-slate-200/60 pt-10">
              <h3 className="text-xl font-bold text-navy mb-6">
                Beneficios clave para tu Negocio
              </h3>
              <div className="grid sm:grid-cols-1 gap-4">
                {service.whyUs.map((benefit, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm flex gap-4"
                  >
                    <div className="h-6 w-6 rounded-full bg-accent-light flex items-center justify-center text-accent text-xs font-bold flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="sticky top-28 bg-white border border-slate-100 rounded-2xl p-8 shadow-xl flex flex-col gap-6">
            <h3 className="text-lg font-bold text-navy">
              ¿Listo para dar el siguiente paso?
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Agenda una consultoría inicial gratuita con nuestro equipo de
              consultores financieros y contables en el Perú. Evaluaremos tu
              situación de forma personalizada y sin compromisos.
            </p>

            <div className="flex flex-col gap-4 mt-2">
              <Link
                href="/contacto"
                className="bg-accent hover:bg-teal-600 text-white font-bold text-center py-3.5 rounded-lg shadow-md hover:shadow-lg transition duration-200"
              >
                {/* <Image
                  src="/whatsapp.svg"
                  alt="Icono de asesoría"
                  width={20}
                  height={20}
                /> */}
                Solicitar Asesoría
              </Link>

              {/* <agu
                href="https://wa.me/51924843203?text=Hola,%20deseo%20solicitar%20informaci%C3%B3n%20sobre%20sus%20servicios"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 border border-slate-200 hover:border-green-500 hover:bg-green-50/40 text-slate-700 hover:text-green-600 font-bold text-center py-3.5 rounded-lg shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
              >
                <svg
                  className="w-5 h-5 text-green-500 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.488 1.459 5.407 1.46h.007c5.818 0 10.55-4.735 10.554-10.56.002-2.823-1.097-5.477-3.086-7.468C17.55 .6 14.9.003 12.014.003 6.195.003 1.46 4.737 1.456 10.562c-.002 1.912.493 3.778 1.431 5.361l-.955 3.486 3.571-.937zm11.362-7.795c-.3-.15-1.77-.875-2.046-.975-.276-.1-.477-.15-.677.15-.2.3-.77.975-.944 1.175-.173.2-.347.225-.647.075-.3-.15-1.266-.467-2.41-1.485-.89-.795-1.49-1.77-1.665-2.07-.173-.3-.02-.462.13-.61.135-.133.3-.35.45-.525.15-.175.2-.3.3-.5s.05-.375-.025-.525C9.9 6.335 9.3 4.875 9.05 4.275c-.244-.593-.49-.512-.677-.52-.175-.008-.375-.01-.575-.01-.2 0-.525.075-.8.375-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.11 3.224 5.112 4.525.714.31 1.272.495 1.707.633.717.228 1.368.196 1.884.118.575-.088 1.77-.724 2.02-1.425.25-.7.25-1.3.175-1.425-.075-.125-.275-.2-.575-.35z" />
                </svg>
                <span>WhatsApp: +51 924 843 203</span>
              </a> */}
            </div>

            <div className="border-t border-slate-100 pt-6 mt-2 text-center">
              <p className="text-xs text-slate-400">
                Atención rápida vía WhatsApp
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
