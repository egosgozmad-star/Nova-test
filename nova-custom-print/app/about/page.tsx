import { SectionHeading } from '@/components/SectionHeading';

export default function AboutPage() {
  return (
    <section className="container-shell py-16 lg:py-20">
      <SectionHeading
        eyebrow="About Us"
        title="Una marca pensada para personalizar, cotizar rápido y producir con orden."
        copy="Nova Custom Print combina atención cercana, procesos claros y una experiencia digital moderna para que cada solicitud llegue mejor estructurada desde el primer contacto." 
      />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          ['Visión', 'Construir una marca confiable para clientes que buscan personalización con claridad, rapidez y buena presentación.'],
          ['Diferencial', 'Separar cotizaciones personalizadas de compras directas reduce fricción y mejora la toma de decisiones del cliente.'],
          ['Enfoque', 'Diseño, validación y producción con seguimiento desde la solicitud hasta la entrega.']
        ].map(([title, copy]) => (
          <article key={title} className="card p-6">
            <h3 className="text-xl font-bold text-slate-900">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
