import { QuoteFormData } from '@/lib/types';

export function calculateQuote(data: QuoteFormData) {
  const usedArea = data.width * data.height * data.quantity;
  let estimatedSheet = '22 x 24';
  let basePrice = 320;

  if (usedArea > 528 && usedArea <= 1320) {
    estimatedSheet = '22 x 60';
    basePrice = 690;
  } else if (usedArea > 1320) {
    estimatedSheet = 'Proyecto personalizado';
    basePrice = Math.round(usedArea * 0.72);
  }

  const serviceFee = data.service === 'Diseño y preparación de arte' ? 180 : 0;
  const urgencyFee = data.urgency === 'urgent' ? Math.round(basePrice * 0.2) : 0;
  const estimatedPrice = basePrice + serviceFee + urgencyFee;
  const turnaround = data.urgency === 'urgent' ? '24 horas' : '2 a 4 días hábiles';

  return {
    estimatedSheet,
    estimatedPrice,
    turnaround,
    usedArea
  };
}
