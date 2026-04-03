async function getData() {
  const [productsRes, ordersRes] = await Promise.all([
    fetch(`${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/api/products`, { cache: 'no-store' }),
    fetch(`${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/api/orders`, { cache: 'no-store' })
  ]);

  const [products, orders] = await Promise.all([productsRes.json(), ordersRes.json()]);
  return { products, orders };
}

export default async function AdminPage() {
  const { products, orders } = await getData();

  return (
    <section className="container-shell py-16 lg:py-20">
      <div className="space-y-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">Admin demo</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950">Panel básico de datos</h1>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-xl font-bold text-slate-900">Productos</h2>
            <pre className="mt-4 overflow-x-auto rounded-2xl bg-slate-950 p-4 text-xs text-slate-100">
              {JSON.stringify(products, null, 2)}
            </pre>
          </div>
          <div className="card p-6">
            <h2 className="text-xl font-bold text-slate-900">Órdenes demo</h2>
            <pre className="mt-4 overflow-x-auto rounded-2xl bg-slate-950 p-4 text-xs text-slate-100">
              {JSON.stringify(orders, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
