import type { Property, Testimonial, FAQ } from '../types';

export const mockProperties: Property[] = [
  {
    id: 'prop-1',
    title: 'Penthouse Exclusivo con Terraza Privada',
    operationType: 'venta',
    propertyType: 'departamento',
    location: 'Buenos Aires',
    neighborhood: 'Puerto Madero',
    price: 850000,
    currency: 'USD',
    bedrooms: 3,
    bathrooms: 4,
    area: 210,
    image: 'https://imgar.zonapropcdn.com/avisos/1/00/58/75/19/70/360x266/2043481948.jpg?isFirstImage=true',
    featured: true,
    shortDescription: 'Vista de 360 grados a la ciudad y el río. Terminaciones de mármol y sistema domótico integral.'
  },
  {
    id: 'prop-2',
    title: 'Residencia Moderna "La Cascada"',
    operationType: 'venta',
    propertyType: 'casa',
    location: 'GBA Norte',
    neighborhood: 'Nordelta',
    price: 1250000,
    currency: 'USD',
    bedrooms: 5,
    bathrooms: 6,
    area: 450,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200',
    featured: true,
    shortDescription: 'Diseño arquitectónico de vanguardia con salida directa a la laguna y piscina climatizada.'
  },
  {
    id: 'prop-3',
    title: 'Loft Industrial Reciclado',
    operationType: 'alquiler',
    propertyType: 'departamento',
    location: 'Buenos Aires',
    neighborhood: 'Palermo Soho',
    price: 2500,
    currency: 'USD',
    bedrooms: 1,
    bathrooms: 2,
    area: 95,
    image: 'https://i.pinimg.com/236x/a4/fa/79/a4fa79ff7b2a2f370e979f57bfb6133e.jpg',
    featured: true,
    shortDescription: 'Ideal para solteros o parejas. Doble altura, techos de madera original y gran luminosidad.'
  },
  {
    id: 'prop-4',
    title: 'Chalet Clásico de Estilo Inglés',
    operationType: 'venta',
    propertyType: 'casa',
    location: 'GBA Norte',
    neighborhood: 'San Isidro R',
    price: 680000,
    currency: 'USD',
    bedrooms: 4,
    bathrooms: 3,
    area: 320,
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=1200',
    featured: true,
    shortDescription: 'Hermoso jardín parquizado, garage para 3 autos y detalles de boiserie conservados.'
  },
  {
    id: 'prop-5',
    title: 'Oficinas Corporativas Triunvirato',
    operationType: 'alquiler',
    propertyType: 'oficina',
    location: 'Buenos Aires',
    neighborhood: 'Belgrano',
    price: 4500,
    currency: 'USD',
    bedrooms: 0,
    bathrooms: 4,
    area: 300,
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200',
    featured: false,
    shortDescription: 'Piso completo de oficinas con salas de reuniones y comedor privado. Ubicación estratégica.'
  },
  {
    id: 'prop-6',
    title: 'Lote de Categoría Golf & Lagoon',
    operationType: 'venta',
    propertyType: 'lote',
    location: 'GBA Sur',
    neighborhood: 'Canning',
    price: 125000,
    currency: 'USD',
    bedrooms: 0,
    bathrooms: 0,
    area: 1200,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200',
    featured: false,
    shortDescription: 'El mejor lote del barrio. Orientación noroeste con 40 metros de costa sobre la laguna.'
  }
];

export const mockTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Martín Rodríguez',
    role: 'Vendedor en Puerto Madero',
    content: 'Vendieron mi departamento en tiempo récord. La calidad de las fotos y el trato profesional de los tasadores marcó la diferencia.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'test-2',
    name: 'Carolina Paz',
    role: 'Compradora en San Isidro',
    content: 'Encontraron exactamente lo que buscaba para mi familia. El asesoramiento legal me dio la tranquilidad que necesitaba.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'test-3',
    name: 'Ignacio Silva',
    role: 'Inversionista',
    content: 'Excelente gestión de alquileres comerciales. Rapidez, seriedad y filtros de garantía impecables.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
  }
];

export const mockFaq: FAQ[] = [
  {
    id: 'faq-1',
    question: '¿Qué incluye el servicio de tasación?',
    answer: 'Incluye visita técnica, análisis comparativo de mercado (ACM), informe de valuación firmado y asesoramiento de precio sugerido para venta rápida.'
  },
  {
    id: 'faq-2',
    question: '¿Cómo coordinan las visitas a las propiedades?',
    answer: 'Todas las visitas son programadas con 24/48hs de anticipación y acompañadas siempre por un asesor matriculado de nuestra firma.'
  },
  {
    id: 'faq-3',
    question: '¿Trabajan con propiedades fuera de Buenos Aires?',
    answer: 'Nos especializamos en CABA y GBA (Norte y Sur). Para el interior del país, operamos a través de nuestra red de inmobiliarias aliadas.'
  },
  {
    id: 'faq-4',
    question: '¿Tienen departamento legal propio?',
    answer: 'Sí, contamos con un equipo legal especializado en derecho inmobiliario para garantizar que cada boleto y escritura sea 100% seguro.'
  }
];
