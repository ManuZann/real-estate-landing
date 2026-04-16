export type OperationType = 'venta' | 'alquiler';
export type PropertyType = 'departamento' | 'casa' | 'oficina' | 'lote';

export interface Property {
  id: string;
  title: string;
  operationType: OperationType;
  propertyType: PropertyType;
  location: string;
  neighborhood: string;
  price: number;
  currency: 'USD' | 'ARS';
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string;
  featured: boolean;
  shortDescription: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  image: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}
