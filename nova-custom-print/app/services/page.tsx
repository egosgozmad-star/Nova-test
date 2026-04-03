import { SectionHeading } from '@/components/SectionHeading';
import { ServiceCards } from '@/components/ServiceCards';

export default function ServicesPage() {
  return (
    <section className="container-shell py-16 lg:py-20">
      <SectionHeading
        eyebrow="Servicios"
        title="Tu oferta comercial explicada de forma simple y accionable."
        copy="Cada servicio puede después extenderse a páginas individuales, preguntas frecuentes, tiempos de entrega y políticas por categoría." 
      />
      <div className="mt-10">
        <ServiceCards />
      </div>
    </section>
  );
}
