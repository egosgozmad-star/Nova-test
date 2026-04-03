import { products } from '@/data/products';

export function ProductGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {products.map((product) => (
        <article key={product.id} className="card p-6">
          <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700">
            {product.category}
          </span>
          <h3 className="mt-4 text-xl font-bold text-slate-900">{product.name}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-600">{product.description}</p>
          <div className="mt-6 space-y-2 text-sm text-slate-600">
            <p><strong>Tamaño:</strong> {product.size}</p>
            <p><strong>Entrega:</strong> {product.turnaround}</p>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <p className="text-2xl font-black text-slate-950">L. {product.price}</p>
            <button className="btn-secondary">Agregar</button>
          </div>
        </article>
      ))}
    </div>
  );
}
