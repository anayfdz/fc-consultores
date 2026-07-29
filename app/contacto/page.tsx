import ContactForm from "@/components/ContactForm";

export default function ContactoPage() {
  return (
    <section className="bg-navy py-20">
      <div className="container-content grid lg:grid-cols-2 gap-12 items-start">
        <div className="text-white max-w-lg">
          <h1 className="text-3xl font-extrabold mb-4">Contáctanos</h1>
          <p className="text-gray-300 leading-relaxed">
            Cuéntanos sobre tu empresa y te contactaremos para agendar una
            asesoría inicial sin compromiso.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
