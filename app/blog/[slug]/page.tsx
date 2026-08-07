import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowLeft, User, TrendingUp, ChevronRight } from "lucide-react";

interface Block {
  type: "paragraph" | "heading" | "list" | "quote";
  content: string | string[];
}

interface ArticleData {
  title: string;
  category: "Finanzas" | "Impuestos" | "Contabilidad" | "Emprendimiento";
  date: string;
  readTime: string;
  gradient: string;
  introduction: string;
  blocks: Block[];
}

const articlesContentData: Record<string, ArticleData> = {
  "calendario-tributario-2026": {
    title: "Calendario Tributario 2026 en Perú: Fechas Clave de SUNAT",
    category: "Impuestos",
    date: "Ene 15, 2026",
    readTime: "5 min",
    gradient: "from-blue-600 to-indigo-700",
    introduction: "Mantenerse al día con el calendario tributario de la SUNAT es uno de los deberes más críticos para cualquier empresario o persona jurídica en el Perú. Olvidar una fecha límite puede resultar en multas costosas, intereses moratorios y auditorías imprevistas.",
    blocks: [
      {
        type: "heading",
        content: "1. Cronograma de Vencimientos Mensuales"
      },
      {
        type: "paragraph",
        content: "La SUNAT publica anualmente el cronograma de vencimientos mensuales para la declaración y pago de tributos como el IGV (Impuesto General a las Ventas) y el Impuesto a la Renta mensual. Este cronograma se organiza y rige de acuerdo al último dígito del RUC de la empresa."
      },
      {
        type: "list",
        content: [
          "Dígitos 0 y 1: Generalmente vencen a mediados del mes siguiente al periodo declarado.",
          "Buenos Contribuyentes: Gozan de un cronograma especial que usualmente les otorga de 3 a 5 días hábiles de plazo extra en comparación con el cronograma general.",
          "Declaración de PLAME (planilla electrónica) y AFPNet: Estas obligaciones laborales y previsionales vencen en fechas muy cercanas o paralelas a las declaraciones de SUNAT."
        ]
      },
      {
        type: "heading",
        content: "2. Declaración Jurada Anual del Impuesto a la Renta"
      },
      {
        type: "paragraph",
        content: "Para el ejercicio fiscal anterior, la declaración anual se realiza entre marzo y abril de cada año fiscal. Es crucial contar con el balance de comprobación de la empresa y los estados financieros cerrados con suficiente anticipación para determinar correctamente la base imponible y aplicar los gastos deducibles permitidos por la Ley del Impuesto a la Renta (LIR)."
      },
      {
        type: "quote",
        content: "Tip de Consultor: Un error común es registrar gastos personales en las cuentas de la empresa. SUNAT los considerará reparables en una auditoría, generando Impuesto a la Renta omitido más intereses y multas del 50% del tributo omitido."
      }
    ]
  },
  "optimizar-flujo-caja-pyme": {
    title: "5 Estrategias Prácticas para Optimizar el Flujo de Caja en tu Pyme",
    category: "Finanzas",
    date: "Dic 12, 2025",
    readTime: "4 min",
    gradient: "from-teal-500 to-emerald-600",
    introduction: "Muchas empresas que registran buenas utilidades contables terminan quebrando debido a problemas de liquidez y no de rentabilidad. El flujo de caja (cash flow) es la sangre de tu negocio, y controlarlo es crucial para la supervivencia operativa.",
    blocks: [
      {
        type: "heading",
        content: "1. Proyecta tu Flujo de Caja de Manera Semanal"
      },
      {
        type: "paragraph",
        content: "No esperes al fin de mes para saber cuánto dinero te queda en bancos. Lleva una plantilla financiera o utiliza un software ERP donde proyectes los ingresos (cobranzas pendientes) y egresos (pagos de planillas, proveedores, impuestos y servicios) semanalmente a 8 o 12 semanas vista."
      },
      {
        type: "heading",
        content: "2. Reduce los Plazos de Cobranza y Agiliza la Facturación"
      },
      {
        type: "paragraph",
        content: "Factura inmediatamente después de entregar el producto o culminar el servicio. De ser posible, solicita adelantos mínimos (30% o 50%) para cubrir los costos iniciales de producción, y reduce las facilidades de crédito a clientes corporativos a plazos prudentes (15 a 30 días máximo)."
      },
      {
        type: "heading",
        content: "3. Negocia Plazos de Pago Extendidos con Proveedores"
      },
      {
        type: "paragraph",
        content: "Pacta plazos de pago de 30 o 45 días con tus proveedores estratégicos. Esto te permite financiar la materia prima o mercadería directamente con el flujo de las ventas antes de tener que desembolsar el dinero."
      },
      {
        type: "quote",
        content: "La rentabilidad es una opinión, pero la caja es un hecho real. Cuida tu saldo de caja diario como el recurso más valioso de tu negocio."
      }
    ]
  },
  "registro-marca-indecopi": {
    title: "Guía de Registro de Marca ante INDECOPI: Todo lo que debes saber",
    category: "Emprendimiento",
    date: "Nov 28, 2025",
    readTime: "6 min",
    gradient: "from-purple-500 to-pink-600",
    introduction: "Muchos emprendedores cometen el error de invertir miles de soles en publicidad, letreros y desarrollo de marca sin haberla registrado formalmente. Esto abre la posibilidad de que un tercero registre el mismo nombre y te obligue por la vía legal a cambiar de identidad de la noche a la mañana.",
    blocks: [
      {
        type: "heading",
        content: "1. Búsqueda de Viabilidad Marcaria: El Paso Inicial Obligatorio"
      },
      {
        type: "paragraph",
        content: "Antes de ingresar la solicitud de registro ante el INDECOPI, debes realizar una búsqueda fonética y figurativa en la base de datos institucional. Esto te indicará si existe alguna marca idéntica o similar registrada anteriormente para la misma clase de productos o servicios (Clasificación de Niza)."
      },
      {
        type: "heading",
        content: "2. Presentación de la Solicitud y Publicación"
      },
      {
        type: "paragraph",
        content: "Una vez confirmada la viabilidad del nombre, se presenta el expediente técnico. INDECOPI realiza un examen formal y procede a publicar la solicitud de manera gratuita en la Gaceta Electrónica de Propiedad Industrial. A partir de ese momento, terceros tienen un plazo de 30 días hábiles para formular oposiciones."
      },
      {
        type: "heading",
        content: "3. Examen de Fondo y Otorgamiento del Título"
      },
      {
        type: "paragraph",
        content: "Si no se presentan oposiciones, INDECOPI realiza la evaluación de fondo para validar que la marca no infrinja ninguna prohibición legal. Si todo marcha bien, se emite la resolución que te otorga los derechos exclusivos sobre la marca por un periodo de 10 años renovables."
      }
    ]
  },
  "beneficios-auditoria-preventiva": {
    title: "Los Beneficios de una Auditoría Contable Preventiva antes de SUNAT",
    category: "Contabilidad",
    date: "Oct 10, 2025",
    readTime: "5 min",
    gradient: "from-amber-500 to-orange-600",
    introduction: "Las fiscalizaciones de la SUNAT son procesos naturales en el entorno empresarial peruano. Sin embargo, enfrentar una revisión fiscal con inconsistencias contables puede resultar en multas onerosas. Una auditoría preventiva es tu mejor mecanismo de defensa.",
    blocks: [
      {
        type: "heading",
        content: "1. Identificación Oportuna de Inconsistencias y Riesgos"
      },
      {
        type: "paragraph",
        content: "La auditoría preventiva evalúa tus transacciones contables, registros tributarios y libros electrónicos usando los mismos criterios y normativas que aplicaría un fiscalizador de la SUNAT. Permite detectar facturas sin sustento de operaciones reales (fehaciencia), errores en desbalances de caja e inconsistencias en inventarios antes de que finalice el año."
      },
      {
        type: "heading",
        content: "2. Evaluación y Mejora del Sistema de Control Interno"
      },
      {
        type: "paragraph",
        content: "Una auditoría no solo rastrea errores numéricos, sino que audita el proceso en sí. Al analizar los flujos administrativos, se formulan recomendaciones en la conciliación de bancos y compras de activos fijos, previniendo fraudes y fugas de capital operativo."
      },
      {
        type: "quote",
        content: "Invertir en una revisión interna preventiva cuesta una pequeña fracción en comparación con las multas del 50% del tributo omitido e intereses acumulados que aplica la SUNAT."
      }
    ]
  },
  "formalizacion-empresas-peru": {
    title: "Mypes en Perú: Régimen MYPE Tributario vs. Régimen General",
    category: "Impuestos",
    date: "Sep 22, 2025",
    readTime: "7 min",
    gradient: "from-indigo-500 to-sky-600",
    introduction: "Elegir el régimen tributario adecuado al formalizar tu negocio en el Perú es una decisión clave. Optar por el régimen equivocado puede aumentar tu carga fiscal o limitar de forma severa tu capacidad de emitir comprobantes a grandes clientes.",
    blocks: [
      {
        type: "heading",
        content: "1. El Régimen MYPE Tributario (RMT)"
      },
      {
        type: "paragraph",
        content: "Este régimen está orientado a las micro y pequeñas empresas cuyos ingresos anuales netos no superen las 1700 UIT (Unidades Impositivas Tributarias). Posee tasas del Impuesto a la Renta muy competitivas y de carácter progresivo:"
      },
      {
        type: "list",
        content: [
          "Ganancia neta hasta 15 UIT: Paga solo una tasa del 10% de Impuesto a la Renta anual.",
          "Ganancia neta sobre las 15 UIT: Aplica la tasa estándar del 29.5% anual.",
          "Pagos a cuenta mensuales: Se calcula bajo el 1% de los ingresos netos del mes (si las ventas acumuladas son menores a 300 UIT)."
        ]
      },
      {
        type: "heading",
        content: "2. El Régimen General (RG)"
      },
      {
        type: "paragraph",
        content: "Está orientado a medianas y grandes empresas que facturan sin límites de ingresos. Aplica la tasa plana del 29.5% de Impuesto a la Renta anual desde el primer sol de utilidad neta y pagos a cuenta mensuales de 1.5% o coeficiente del año anterior. Exige contabilidad completa pero no tiene restricciones en actividades."
      }
    ]
  },
  "kpis-financieros-gestion": {
    title: "Indicadores Financieros Clave (KPIs) que todo Gerente debe medir",
    category: "Finanzas",
    date: "Ago 18, 2025",
    readTime: "5 min",
    gradient: "from-violet-600 to-indigo-800",
    introduction: "Gestionar una empresa sin monitorear sus indicadores financieros es como pilotar una nave a ciegas. Los KPIs financieros te entregan la información objetiva para medir la salud de la estructura de capital de tu negocio y predecir riesgos futuros.",
    blocks: [
      {
        type: "heading",
        content: "1. Ratios de Liquidez: ¿Puedes Pagar tus Compromisos a Corto Plazo?"
      },
      {
        type: "paragraph",
        content: "La Liquidez Corriente (Activo Corriente / Pasivo Corriente) mide tu capacidad para cubrir las deudas inmediatas utilizando los recursos líquidos disponibles en el corto plazo. Un ratio saludable debe estar por encima de 1.0. Si es menor, la empresa se encuentra en riesgo inminente de cesación de pagos."
      },
      {
        type: "heading",
        content: "2. Ratios de Rentabilidad: ¿Qué tan Eficiente es tu Operación?"
      },
      {
        type: "paragraph",
        content: "El Margen Bruto (Utilidad Bruta / Ventas Netas) y el Margen Neto (Utilidad Neta / Ventas Netas) miden la proporción de ganancias que queda de las ventas después de pagar los costos directos de producción y administración. Evaluar la tendencia mensual de estos márgenes previene incrementos desmedidos en gastos operativos."
      }
    ]
  }
};

export function generateStaticParams() {
  return Object.keys(articlesContentData).map((slug) => ({
    slug: slug,
  }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articlesContentData[slug];

  if (!article) {
    notFound();
  }

  const recentArticles = Object.entries(articlesContentData)
    .filter(([key]) => key !== slug)
    .slice(0, 3);

  return (
    <div className="bg-slate-50/50 min-h-screen">
      <section className={`relative bg-gradient-to-br ${article.gradient} text-white py-16 lg:py-24 overflow-hidden`}>
        <div className="absolute inset-0 bg-black/15 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-white/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative container-content">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold text-accent-light hover:text-white uppercase tracking-widest transition-colors mb-8 group"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
            Volver al Blog
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex gap-4 items-center text-xs mb-6">
              <span className="bg-white/20 text-white font-bold px-3 py-1 rounded-md border border-white/10">
                {article.category}
              </span>
              <span className="flex items-center gap-1.5"><Calendar size={14} /> {article.date}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} /> {article.readTime}</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              {article.title}
            </h1>
          </div>
        </div>
      </section>

      <section className="container-content py-16 lg:py-24">
        <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-16 items-start">
          <article className="bg-white border border-slate-100 rounded-3xl p-8 sm:p-12 shadow-sm flex flex-col gap-8">
            <p className="text-slate-700 text-lg leading-relaxed font-medium border-l-4 border-accent pl-5">
              {article.introduction}
            </p>

            {article.blocks.map((block, idx) => {
              if (block.type === "heading") {
                return (
                  <h2 key={idx} className="text-2xl font-bold text-navy mt-6 mb-2">
                    {block.content as string}
                  </h2>
                );
              }
              if (block.type === "paragraph") {
                return (
                  <p key={idx} className="text-slate-600 leading-relaxed text-sm sm:text-base">
                    {block.content as string}
                  </p>
                );
              }
              if (block.type === "list") {
                const listItems = block.content as string[];
                return (
                  <ul key={idx} className="list-disc pl-6 flex flex-col gap-3 text-slate-600 text-sm sm:text-base">
                    {listItems.map((item, itemIdx) => (
                      <li key={itemIdx} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }
              if (block.type === "quote") {
                return (
                  <div key={idx} className="bg-slate-50 border-l-4 border-accent rounded-r-xl p-5 my-4">
                    <p className="text-slate-700 font-semibold italic text-sm leading-relaxed">
                      {block.content as string}
                    </p>
                  </div>
                );
              }
              return null;
            })}
          </article>

          <div className="flex flex-col gap-8 sticky top-28">
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex gap-4 items-center">
              <div className="h-12 w-12 bg-accent-light rounded-full flex items-center justify-center text-accent">
                <User size={24} />
              </div>
              <div>
                <h4 className="font-bold text-navy text-sm">Equipo Consultor</h4>
                <p className="text-slate-400 text-xs mt-0.5">FC Consultores</p>
              </div>
            </div>

            <div className="bg-navy text-white rounded-2xl p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-2xl pointer-events-none -mr-16 -mt-16" />
              
              <div className="relative z-10 flex flex-col gap-4">
                <h3 className="text-lg font-bold text-white leading-snug">¿Necesitas asesoría personalizada?</h3>
                <p className="text-slate-300 text-xs leading-relaxed">
                  SUNAT, contabilidad y control financiero. Conversa hoy mismo con uno de nuestros consultores sin ningún costo.
                </p>
                <Link
                  href="/contacto"
                  className="bg-accent hover:bg-teal-600 text-white font-bold text-center text-xs py-3 rounded-lg shadow-md transition duration-200 mt-2"
                >
                  Agendar Diagnóstico Gratis
                </Link>
              </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
              <h4 className="font-bold text-navy text-sm uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">Otros artículos</h4>
              <ul className="flex flex-col gap-4">
                {recentArticles.map(([key, value]) => (
                  <li key={key} className="group">
                    <Link href={`/blog/${key}`} className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-accent uppercase tracking-wider">{value.category}</span>
                      <h5 className="text-xs font-bold text-navy group-hover:text-accent transition-colors leading-tight line-clamp-2">
                        {value.title}
                      </h5>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
