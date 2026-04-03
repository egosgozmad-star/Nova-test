import { NextRequest, NextResponse } from 'next/server';
import { calculateQuote } from '@/lib/quote';
import type { QuoteFormData } from '@/lib/types';

function validate(data: Partial<QuoteFormData>) {
  if (!data.name || !data.email || !data.phone || !data.service) {
    return 'Completa los datos básicos requeridos.';
  }
  if (!data.quantity || data.quantity < 1) return 'La cantidad debe ser mayor a 0.';
  if (!data.width || !data.height) return 'Debes indicar ancho y alto.';
  return null;
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as QuoteFormData;
  const error = validate(body);

  if (error) {
    return NextResponse.json({ error }, { status: 400 });
  }

  const estimate = calculateQuote(body);
  const quoteId = `Q-${Date.now().toString().slice(-6)}`;

  return NextResponse.json({
    ok: true,
    quoteId,
    estimate
  });
}
