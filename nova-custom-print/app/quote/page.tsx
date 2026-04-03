import { QuoteForm } from '@/components/QuoteForm';
import { SectionHeading } from '@/components/SectionHeading';

export default function QuotePage() {
  return (
    <section className="container-shell py-16 lg:py-20">
      <SectionHeading
        eyebrow="Cotizaciones"
        title="Recibe solicitudes bien estructuradas desde tu sitio."
        copy="Este módulo sirve como base para luego integrar carga real de archivos, automatizaciones, ClickUp, correo y base de datos persistente." 
      />
      <div className="mt-10">
        <QuoteForm />
      </div>
    </section>
  );
}
