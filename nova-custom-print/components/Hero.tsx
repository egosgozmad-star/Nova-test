import Link from 'next/link';

export function Hero() {
  return (
    <section className="container-shell grid gap-10 py-16 lg:grid-cols-[1.2fr_.8fr] lg:py-24">
      <div>
        <span className="inline-flex rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700">
          DTF, sublimación y personalizados
        </span>
        <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
          Una web lista para vender, cotizar y convertir pedidos en producción.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Presenta tu negocio, recibe solicitudes de cotización estructuradas y vende productos estándar desde una misma plataforma.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/quote" className="btn-primary">
            Solicitar cotización
          </Link>
          <Link href="/shop" className="btn-secondary">
            Ver compras directas
          </Link>
        </div>
      </div>
      <div className="card p-6 lg:p-8">
        <div className="rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-slate-950 p-8 text-white">
          <p className="text-sm font-semibold uppercase tracking-wide text-white/70">Flujo del cliente</p>
          <div className="mt-6 space-y-4">
            {[
              '1. Explora servicios y productos',
              '2. Cotiza o compra directamente',
              '3. Recibe confirmación automática',
              '4. Tu equipo revisa y produce'
            ].map((step) => (
              <div key={step} className="rounded-2xl border border-white/10 bg-white/10 p-4 text-sm font-medium">
                {step}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
