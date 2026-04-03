export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-shell grid gap-8 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Nova Custom Print</h3>
          <p className="mt-3 text-sm text-slate-600">
            Personalización, DTF y sublimación con un flujo claro de cotización y compra directa.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-900">Navegación</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Inicio</li>
            <li>Servicios</li>
            <li>Cotizaciones</li>
            <li>Compras directas</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-900">Contacto</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Puerto Cortés, Honduras</li>
            <li>ventas@novacustomprint.com</li>
            <li>+504 0000-0000</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
