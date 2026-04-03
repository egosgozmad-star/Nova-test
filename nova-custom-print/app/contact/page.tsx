export default function ContactPage() {
  return (
    <section className="container-shell py-16 lg:py-20">
      <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">Contacto</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950">Hablemos de tu próximo pedido.</h1>
          <p className="mt-4 text-lg text-slate-600">
            Esta página puede conectarse más adelante a WhatsApp, correo, mapas y formularios de atención comercial.
          </p>
        </div>
        <div className="card p-6 md:p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="label">Nombre</label>
              <input className="input" placeholder="Tu nombre" />
            </div>
            <div>
              <label className="label">Correo</label>
              <input className="input" placeholder="correo@ejemplo.com" />
            </div>
            <div className="md:col-span-2">
              <label className="label">Mensaje</label>
              <textarea className="input min-h-40" placeholder="Cuéntanos qué necesitas." />
            </div>
          </div>
          <button className="btn-primary mt-6">Enviar mensaje</button>
        </div>
      </div>
    </section>
  );
}
