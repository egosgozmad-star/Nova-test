export type QuoteFormData = {
  name: string;
  email: string;
  phone: string;
  service: string;
  quantity: number;
  width: number;
  height: number;
  urgency: 'normal' | 'urgent';
  notes: string;
};

export type QuoteResponse = {
  ok: boolean;
  quoteId: string;
  estimate: {
    estimatedSheet: string;
    estimatedPrice: number;
    turnaround: string;
    usedArea: number;
  };
};
