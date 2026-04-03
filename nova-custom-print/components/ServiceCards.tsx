const services = [
  {
    title: 'DTF por gangsheet',
    description: 'Cotiza por tamaño, volumen o compra formatos estándar listos para producción.'
  },
  {
    title: 'Sublimación',
    description: 'Tazas, textiles y productos promocionales con acabados de alta calidad.'
  },
  {
    title: 'Personalizados',
    description: 'Merch, artículos promocionales y piezas especiales para marcas y eventos.'
  },
  {
    title: 'Diseño y preparación de arte',
    description: 'Soporte para archivos, ajuste de medidas y validación antes de impresión.'
  }
];

export function ServiceCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {services.map((service) => (
        <article key={service.title} className="card p-6">
          <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-xl font-bold text-brand-700">
            ✦
          </div>
          <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
        </article>
      ))}
    </div>
  );
}
