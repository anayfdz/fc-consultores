import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-slate-400 pt-16 pb-12 border-t border-slate-950">
      <div className="container-content grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand column */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-extrabold text-white tracking-tight">
              FC <span className="text-accent">Consultores</span>
            </span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed mt-2">
            Gestión, Administración y Finanzas. Ofrecemos soluciones contables, tributarias y financieras integrales bajo los más altos estándares profesionales.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="#" className="text-slate-400 hover:text-accent transition-colors p-1" aria-label="LinkedIn">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="#" className="text-slate-400 hover:text-accent transition-colors p-1" aria-label="Facebook">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Services column */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Servicios</h4>
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <Link href="/servicios/asesoria-financiera" className="hover:text-accent transition-colors">
                Asesoría Financiera
              </Link>
            </li>
            <li>
              <Link href="/servicios/asesoria-contable" className="hover:text-accent transition-colors">
                Asesoría Contable
              </Link>
            </li>
            <li>
              <Link href="/servicios/auditoria-contable" className="hover:text-accent transition-colors">
                Auditoría Contable
              </Link>
            </li>
            <li>
              <Link href="/servicios/gestion-empresarial" className="hover:text-accent transition-colors">
                Gestión Empresarial
              </Link>
            </li>
            {/* <li>
              <Link href="/servicios/marcas-patentes" className="hover:text-accent transition-colors">
                Marcas y Patentes
              </Link>
            </li> */}
          </ul>
        </div>

        {/* Company Links column */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Enlaces</h4>
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <Link href="/resultados" className="hover:text-accent transition-colors">
                Resultados
              </Link>
            </li>
            <li>
              <Link href="/consultores" className="hover:text-accent transition-colors">
                Nuestros Consultores
              </Link>
            </li>
            <li>
              <Link href="/contacto" className="hover:text-accent transition-colors">
                Contacto
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-accent transition-colors">
                Blog y Novedades
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact column */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Contacto</h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li className="flex gap-3 items-start">
              <MapPin size={18} className="text-accent flex-shrink-0 mt-0.5" />
              <span>Lima, Perú</span>
            </li>
            <li className="flex gap-3 items-start">
              <Phone size={18} className="text-accent flex-shrink-0 mt-0.5" />
              <span>+51 924843203</span>
            </li>
            <li className="flex gap-3 items-start">
              <Mail size={18} className="text-accent flex-shrink-0 mt-0.5" />
              <span className="break-all">equipo@fcconsultores.cc</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright separator */}
      <div className="container-content pt-8 border-t border-slate-900/60 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} FC Consultores – Gestión, Administración y Finanzas. Todos los derechos reservados.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-accent transition-colors">Política de Privacidad</a>
          <a href="#" className="hover:text-accent transition-colors">Términos de Servicio</a>
        </div>
      </div>
    </footer>
  );
}
