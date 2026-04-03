import { NextResponse } from 'next/server';

const demoOrders = [
  {
    id: 'ORD-1001',
    customer: 'Cliente demo',
    status: 'Pendiente de producción',
    total: 690,
    type: 'Compra directa'
  },
  {
    id: 'ORD-1002',
    customer: 'Cliente demo 2',
    status: 'Cotización recibida',
    total: 320,
    type: 'Cotización'
  }
];

export async function GET() {
  return NextResponse.json(demoOrders);
}
