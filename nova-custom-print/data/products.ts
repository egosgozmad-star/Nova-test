export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  size: string;
  turnaround: string;
};

export const products: Product[] = [
  {
    id: 'gs-22x24',
    name: 'Gangsheet DTF 22x24',
    category: 'DTF',
    description: 'Ideal para pedidos pequeños, pruebas y diseños de bajo volumen.',
    price: 320,
    size: '22 x 24 in',
    turnaround: '24 a 48 horas'
  },
  {
    id: 'gs-22x60',
    name: 'Gangsheet DTF 22x60',
    category: 'DTF',
    description: 'Formato recomendado para marcas pequeñas y producción recurrente.',
    price: 690,
    size: '22 x 60 in',
    turnaround: '24 a 48 horas'
  },
  {
    id: 'mug-premium',
    name: 'Taza personalizada premium',
    category: 'Sublimación',
    description: 'Taza blanca de 11 oz con impresión a full color.',
    price: 135,
    size: '11 oz',
    turnaround: '2 a 3 días'
  },
  {
    id: 'tee-basic',
    name: 'Camiseta personalizada básica',
    category: 'Personalizados',
    description: 'Incluye prenda, impresión simple y revisión básica del arte.',
    price: 260,
    size: 'S al XL',
    turnaround: '2 a 4 días'
  }
];
