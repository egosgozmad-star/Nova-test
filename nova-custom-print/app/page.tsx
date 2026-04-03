import { Hero } from '@/components/Hero';
import { SectionHeading } from '@/components/SectionHeading';
import { ServiceCards } from '@/components/ServiceCards';
import { ProductGrid } from '@/components/ProductGrid';

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="container-shell py-12 lg:py-16">
        <SectionHeading
          eyebrow="Servicios"
          title="Dos caminos comerciales claros: cotizar o comprar."
          copy="La estructura fue pensada para que el cliente entienda rápido qué ofreces y pueda avanzar sin fricción hacia la solicitud o la compra." 
        />
        <div className="mt-10">
          <ServiceCards />
        </div>
      </section>
      <section className="container-shell py-12 lg:py-16">
        <SectionHeading
          eyebrow="Compras directas"
          title="Productos estándar listos para checkout"
          copy="Estos productos funcionan como catálogo base para ventas rápidas, mientras las cotizaciones manejan necesidades personalizadas." 
        />
        <div className="mt-10">
          <ProductGrid />
        </div>
      </section>
    </>
  );
}
