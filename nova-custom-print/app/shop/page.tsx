import { ProductGrid } from '@/components/ProductGrid';
import { SectionHeading } from '@/components/SectionHeading';

export default function ShopPage() {
  return (
    <section className="container-shell py-16 lg:py-20">
      <SectionHeading
        eyebrow="Compras directas"
        title="Productos estándar para una venta más rápida."
        copy="Aquí el cliente encuentra formatos definidos, precios visibles y una experiencia más cercana a e-commerce." 
      />
      <div className="mt-10">
        <ProductGrid />
      </div>
    </section>
  );
}
