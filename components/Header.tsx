"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

const serviciosLinks = [
  { label: "Asesoría Financiera", href: "/servicios/asesoria-financiera" },
  { label: "Asesoría Contable", href: "/servicios/asesoria-contable" },
  { label: "Auditoría Contable", href: "/servicios/auditoria-contable" },
  { label: "Gestión Empresarial", href: "/servicios/gestion-empresarial" },
  { label: "Marcas y Patentes", href: "/servicios/marcas-patentes" },
];

const blogLinks = [
  { label: "Últimos artículos", href: "/blog" },
  { label: "Casos de éxito", href: "/blog/casos-de-exito" },
];

export default function Header() {
  const [openMenu, setOpenMenu] = useState<"servicios" | "blog" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/60 shadow-sm transition-all duration-300">
      <div className="container-content flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative overflow-hidden transition-transform duration-300 group-hover:scale-105">
            <Image src="/logo-fc.svg" alt="Logo FC Consultores" width={0} height={0} className="h-11 w-auto" />
          </div>
          <span className="hidden sm:block text-[11px] leading-tight text-slate-400 border-l border-slate-200 pl-3 transition-colors group-hover:text-slate-600">
            Gestión, Administración
            <br />y Finanzas
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8 text-navy font-semibold">
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("servicios")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button className="flex items-center gap-1 hover:text-accent transition-colors duration-200 py-2 cursor-pointer">
              Servicios <ChevronDown size={15} className={`transition-transform duration-200 ${openMenu === "servicios" ? "rotate-180" : ""}`} />
            </button>
            {openMenu === "servicios" && (
              <div className="absolute left-0 top-full pt-2 w-64 animate-in fade-in slide-in-from-top-1 duration-200">
                <ul className="bg-white shadow-xl rounded-xl py-2 border border-slate-100/80 overflow-hidden">
                  {serviciosLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="block px-4 py-2.5 text-sm font-medium text-graytext hover:bg-slate-50 hover:text-accent transition-all duration-150"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <Link href="/resultados" className="hover:text-accent transition-colors duration-200 py-2">
            Resultados
          </Link>
          <Link href="/consultores" className="hover:text-accent transition-colors duration-200 py-2">
            Consultores
          </Link>
          <Link href="/contacto" className="hover:text-accent transition-colors duration-200 py-2">
            Contacto
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("blog")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button className="flex items-center gap-1 hover:text-accent transition-colors duration-200 py-2 cursor-pointer">
              Blog <ChevronDown size={15} className={`transition-transform duration-200 ${openMenu === "blog" ? "rotate-180" : ""}`} />
            </button>
            {openMenu === "blog" && (
              <div className="absolute right-0 top-full pt-2 w-56 animate-in fade-in slide-in-from-top-1 duration-200">
                <ul className="bg-white shadow-xl rounded-xl py-2 border border-slate-100/80 overflow-hidden">
                  {blogLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="block px-4 py-2.5 text-sm font-medium text-graytext hover:bg-slate-50 hover:text-accent transition-all duration-150"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </nav>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-navy hover:text-accent transition-colors p-2"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Abrir menú"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="lg:hidden border-t border-slate-100 bg-white/95 backdrop-blur-md px-6 py-5 flex flex-col gap-4 text-navy font-semibold animate-in slide-in-from-top duration-250">
          <Link href="/servicios" className="hover:text-accent py-1 border-b border-slate-50 transition-colors" onClick={() => setMobileOpen(false)}>
            Servicios
          </Link>
          <Link href="/resultados" className="hover:text-accent py-1 border-b border-slate-50 transition-colors" onClick={() => setMobileOpen(false)}>
            Resultados
          </Link>
          <Link href="/consultores" className="hover:text-accent py-1 border-b border-slate-50 transition-colors" onClick={() => setMobileOpen(false)}>
            Consultores
          </Link>
          <Link href="/contacto" className="hover:text-accent py-1 border-b border-slate-50 transition-colors" onClick={() => setMobileOpen(false)}>
            Contacto
          </Link>
          <Link href="/blog" className="hover:text-accent py-1 transition-colors" onClick={() => setMobileOpen(false)}>
            Blog
          </Link>
        </nav>
      )}
    </header>
  );
}
