'use client';

import { useMemo, useState } from 'react';
import type { QuoteResponse } from '@/lib/types';

const initialState = {
  name: '',
  email: '',
  phone: '',
  service: 'DTF por gangsheet',
  quantity: 1,
  width: 4,
  height: 4,
  urgency: 'normal',
  notes: ''
};

export function QuoteForm() {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<QuoteResponse | null>(null);
  const [error, setError] = useState('');

  const localEstimate = useMemo(() => {
    const usedArea = Number(form.width) * Number(form.height) * Number(form.quantity);
    if (usedArea <= 528) return '22 x 24';
    if (usedArea <= 1320) return '22 x 60';
    return 'Proyecto personalizado';
  }, [form.height, form.quantity, form.width]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          quantity: Number(form.quantity),
          width: Number(form.width),
          height: Number(form.height)
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'No se pudo generar la cotización.');
      }

      setResult(data);
      setForm(initialState);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocurrió un error inesperado.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
      <form onSubmit={handleSubmit} className="card p-6 md:p-8">
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="label">Nombre</label>
            <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div>
            <label className="label">Correo</label>
            <input type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div>
            <label className="label">Teléfono / WhatsApp</label>
            <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          </div>
          <div>
            <label className="label">Servicio</label>
            <select className="input" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
              <option>DTF por gangsheet</option>
              <option>Sublimación</option>
              <option>Personalizados</option>
              <option>Diseño y preparación de arte</option>
            </select>
          </div>
          <div>
            <label className="label">Cantidad</label>
            <input type="number" min="1" className="input" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} required />
          </div>
          <div>
            <label className="label">Urgencia</label>
            <select className="input" value={form.urgency} onChange={(e) => setForm({ ...form, urgency: e.target.value as 'normal' | 'urgent' })}>
              <option value="normal">Normal</option>
              <option value="urgent">Urgente</option>
            </select>
          </div>
          <div>
            <label className="label">Ancho por pieza (in)</label>
            <input type="number" min="1" step="0.1" className="input" value={form.width} onChange={(e) => setForm({ ...form, width: Number(e.target.value) })} required />
          </div>
          <div>
            <label className="label">Alto por pieza (in)</label>
            <input type="number" min="1" step="0.1" className="input" value={form.height} onChange={(e) => setForm({ ...form, height: Number(e.target.value) })} required />
          </div>
          <div className="md:col-span-2">
            <label className="label">Notas</label>
            <textarea className="input min-h-32" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Describe tu pedido, materiales, referencias o necesidades especiales." />
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button className="btn-primary" disabled={loading}>
            {loading ? 'Calculando...' : 'Generar cotización'}
          </button>
          <span className="text-sm text-slate-500">Estimado rápido sugerido: {localEstimate}</span>
        </div>
        {error ? <p className="mt-4 text-sm font-medium text-red-600">{error}</p> : null}
      </form>

      <aside className="space-y-6">
        <div className="card p-6 md:p-8">
          <h3 className="text-xl font-bold text-slate-900">Resumen del módulo</h3>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
            <li>• Captura datos básicos del cliente.</li>
            <li>• Calcula una sugerencia inicial por área.</li>
            <li>• Envía la solicitud al backend.</li>
            <li>• Devuelve precio estimado, formato sugerido y tiempo de entrega.</li>
          </ul>
        </div>
        {result ? (
          <div className="card border border-brand-200 p-6 md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">Cotización generada</p>
            <h3 className="mt-3 text-2xl font-black text-slate-950">Solicitud #{result.quoteId}</h3>
            <div className="mt-5 space-y-2 text-sm text-slate-700">
              <p><strong>Formato sugerido:</strong> {result.estimate.estimatedSheet}</p>
              <p><strong>Precio estimado:</strong> L. {result.estimate.estimatedPrice}</p>
              <p><strong>Tiempo estimado:</strong> {result.estimate.turnaround}</p>
              <p><strong>Área utilizada:</strong> {result.estimate.usedArea} in²</p>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
