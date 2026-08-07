"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Calendar, Clock, ArrowRight, Mail } from "lucide-react";

interface Post {
  id: string;
  title: string;
  excerpt: string;
  category: "Finanzas" | "Impuestos" | "Contabilidad" | "Emprendimiento";
  date: string;
  readTime: string;
  gradient: string;
}

const postsData: Post[] = [
  {
    id: "calendario-tributario-2026",
    title: "Calendario Tributario 2026 en Perú: Fechas Clave de SUNAT",
    excerpt: "Conoce las fechas límite establecidas por la SUNAT para la declaración mensual y anual del Impuesto a la Renta de este año fiscal 2026 y evita multas innecesarias.",
    category: "Impuestos",
    date: "Ene 15, 2026",
    readTime: "5 min",
    gradient: "from-blue-600 to-indigo-700",
  },
  {
    id: "optimizar-flujo-caja-pyme",
    title: "5 Estrategias Prácticas para Optimizar el Flujo de Caja en tu Pyme",
    excerpt: "El flujo de caja es el motor de tu negocio. Descubre cómo proyectar tus ingresos y egresos de forma efectiva para prevenir crisis de liquidez y asegurar inversiones estratégicas.",
    category: "Finanzas",
    date: "Dic 12, 2025",
    readTime: "4 min",
    gradient: "from-teal-500 to-emerald-600",
  },
  {
    id: "registro-marca-indecopi",
    title: "Guía de Registro de Marca ante INDECOPI: Todo lo que debes saber",
    excerpt: "Proteger el nombre de tu empresa, logotipo o eslogan comercial es crucial. Te explicamos los pasos del registro de marcas en el Perú y cómo evitar contingencias legales.",
    category: "Emprendimiento",
    date: "Nov 28, 2025",
    readTime: "6 min",
    gradient: "from-purple-500 to-pink-600",
  },
  {
    id: "beneficios-auditoria-preventiva",
    title: "Los Beneficios de una Auditoría Contable Preventiva antes de SUNAT",
    excerpt: "Hacer auditorías de control interno periódicas ayuda a detectar y subsanar inconsistencias en libros contables a tiempo, mejorando la confiabilidad de tus estados financieros.",
    category: "Contabilidad",
    date: "Oct 10, 2025",
    readTime: "5 min",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    id: "formalizacion-empresas-peru",
    title: "Mypes en Perú: Régimen MYPE Tributario vs. Régimen General",
    excerpt: "¿Vas a formalizar tu empresa? Comparamos los regímenes tributarios peruanos para que elijas el esquema de impuestos que maximice tu liquidez.",
    category: "Impuestos",
    date: "Sep 22, 2025",
    readTime: "7 min",
    gradient: "from-indigo-500 to-sky-600",
  },
  {
    id: "kpis-financieros-gestion",
    title: "Indicadores Financieros Clave (KPIs) que todo Gerente debe medir",
    excerpt: "Aprende a analizar ratios de liquidez, rentabilidad y nivel de endeudamiento para mantener una estructura de capital saludable y atractiva para bancos.",
    category: "Finanzas",
    date: "Ago 18, 2025",
    readTime: "5 min",
    gradient: "from-violet-600 to-indigo-800",
  }
];

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const categories = ["Todos", "Finanzas", "Impuestos", "Contabilidad", "Emprendimiento"];

  const filteredPosts = postsData.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Todos" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = postsData[0];

  async function handleSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const form = new FormData(e.currentTarget);
    const email = form.get("email");

    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setSubscribed(true);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-slate-50/50 min-h-screen">
      <section className="relative bg-navy text-white py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark to-navy" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/15 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative container-content text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
            Nuestro Blog
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-6 mb-4 tracking-tight">
            Artículos, Guías y Novedades
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Mantente al día con los cambios en legislación tributaria peruana, consejos contables y estrategias financieras para impulsar el crecimiento de tu negocio.
          </p>
        </div>
      </section>

      <section className="container-content py-12 lg:py-16">
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-12 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex gap-2 flex-wrap items-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-accent text-white shadow-md shadow-accent/20"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-navy border border-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Buscar artículo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200/80 rounded-xl pl-10 pr-4 py-2.5 text-sm text-navy placeholder:text-slate-400 outline-none focus:border-accent focus:bg-white transition-all"
            />
          </div>
        </div>

        {searchTerm === "" && (selectedCategory === "Todos" || selectedCategory === "Impuestos") && (
          <div className="mb-16 bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 grid lg:grid-cols-2">
            <div className={`bg-gradient-to-br ${featuredPost.gradient} aspect-[4/3] lg:aspect-auto relative flex items-center justify-center p-8 text-white`}>
              <div className="absolute inset-0 bg-black/10" />
              <div className="relative z-10 text-center">
                <span className="text-xs font-bold uppercase tracking-widest bg-white/20 px-3 py-1 rounded-md border border-white/10">
                  Artículo Destacado
                </span>
                <p className="text-white/80 font-bold text-sm mt-6 flex justify-center gap-3">
                  <span>SUNAT 2026</span>
                </p>
              </div>
            </div>
            <div className="p-8 sm:p-12 flex flex-col justify-between">
              <div className="flex flex-col gap-4">
                <div className="flex gap-4 items-center text-xs text-slate-400">
                  <span className="bg-accent-light text-accent font-bold px-2.5 py-1 rounded-md border border-accent/10">
                    {featuredPost.category}
                  </span>
                  <span className="flex items-center gap-1.5"><Calendar size={14} /> {featuredPost.date}</span>
                  <span className="flex items-center gap-1.5"><Clock size={14} /> {featuredPost.readTime}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-navy hover:text-accent transition-colors leading-tight">
                  <Link href={`/blog/${featuredPost.id}`}>{featuredPost.title}</Link>
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {featuredPost.excerpt}
                </p>
              </div>
              <Link
                href={`/blog/${featuredPost.id}`}
                className="inline-flex items-center gap-2 text-accent font-bold text-sm hover:text-teal-700 transition-colors group mt-6"
              >
                Leer artículo completo
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white border border-slate-100/80 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full overflow-hidden"
            >
              <div>
                <div className={`bg-gradient-to-br ${post.gradient} h-48 w-full relative flex items-center justify-center p-6 text-white`}>
                  <div className="absolute inset-0 bg-black/10" />
                  <span className="relative z-10 text-xs font-bold uppercase tracking-widest bg-white/20 px-3 py-1 rounded-md border border-white/10">
                    Blog
                  </span>
                </div>

                <div className="p-6 flex flex-col gap-3">
                  <div className="flex gap-4 items-center text-xs text-slate-400">
                    <span className="bg-accent-light text-accent font-bold px-2 py-0.5 rounded border border-accent/10">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                  </div>
                  <h4 className="text-base font-bold text-navy leading-snug group-hover:text-accent hover:text-accent transition-colors">
                    <Link href={`/blog/${post.id}`}>{post.title}</Link>
                  </h4>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <Link
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center gap-1.5 text-accent font-bold text-xs hover:text-teal-700 transition-colors group"
                >
                  Leer más
                  <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* No results state */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl shadow-sm">
            <p className="text-slate-400 text-lg mb-2">No se encontraron artículos</p>
            <p className="text-slate-500 text-xs">Intenta realizar una búsqueda con palabras distintas.</p>
          </div>
        )}
      </section>

      <section className="container-content pb-20">
        <div className="relative bg-navy text-white rounded-3xl p-8 sm:p-12 overflow-hidden shadow-2xl max-w-5xl mx-auto">
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent/20 rounded-full blur-3xl pointer-events-none -mr-40 -mt-40" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none -ml-40 -mb-40" />
          
          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-xs font-bold text-accent uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/10">
                Suscríbete
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold mt-4 mb-3 tracking-tight">
                Boletín de Asesoría Financiera
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Recibe mensualmente en tu bandeja de entrada consejos contables, alertas sobre regulaciones SUNAT y guías prácticas para gestionar tu negocio.
              </p>
            </div>

            <div>
              {subscribed ? (
                <div className="bg-white/10 border border-white/10 rounded-xl p-6 text-center">
                  <p className="text-accent font-bold text-lg mb-1">¡Gracias por suscribirte!</p>
                  <p className="text-slate-300 text-xs">Te enviaremos las mejores novedades muy pronto.</p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <div className="relative flex-grow">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="Ingresa tu correo"
                      className="w-full bg-slate-950/40 border border-slate-700/50 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-accent focus:ring-2 focus:ring-accent/25 transition-all duration-200"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-accent hover:bg-teal-600 text-white font-bold text-sm tracking-wide px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex-shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? "SUSCRIBIENDO..." : "SUSCRIBIRSE"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
