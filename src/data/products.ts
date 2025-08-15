import { Product } from '@/types/product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Mesa de Comedor Moderna',
    price: 599.99,
    originalPrice: 799.99,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    category: 'Comedor',
    material: 'Madera de Roble',
    dimensions: '180cm x 90cm x 75cm',
    description: 'Elegante mesa de comedor con acabado en madera de roble natural. Perfect para 6-8 personas.',
    inStock: true,
    rating: 4.8,
    reviews: 124
  },
  {
    id: '2',
    name: 'Mesa de Centro Minimalista',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=400&fit=crop',
    category: 'Sala',
    material: 'Vidrio Templado',
    dimensions: '120cm x 60cm x 45cm',
    description: 'Mesa de centro con diseño minimalista, perfecta para espacios modernos.',
    inStock: true,
    rating: 4.5,
    reviews: 89
  },
  {
    id: '3',
    name: 'Mesa de Trabajo Ejecutiva',
    price: 899.99,
    image: 'https://images.unsplash.com/photo-1541558869434-2840d308329a?w=500&h=400&fit=crop',
    category: 'Oficina',
    material: 'Madera de Nogal',
    dimensions: '160cm x 80cm x 75cm',
    description: 'Mesa de trabajo de alta calidad con cajones integrados y acabado premium.',
    inStock: true,
    rating: 4.9,
    reviews: 67
  },
  {
    id: '4',
    name: 'Mesa Auxiliar Industrial',
    price: 199.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500&h=400&fit=crop',
    category: 'Auxiliar',
    material: 'Metal y Madera',
    dimensions: '50cm x 50cm x 55cm',
    description: 'Mesa auxiliar con estilo industrial, combina metal negro y madera reciclada.',
    inStock: true,
    rating: 4.3,
    reviews: 156
  },
  {
    id: '5',
    name: 'Mesa de Comedor Extensible',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1549497538-303791108f95?w=500&h=400&fit=crop',
    category: 'Comedor',
    material: 'Madera Maciza',
    dimensions: '140-220cm x 90cm x 75cm',
    description: 'Mesa extensible que se adapta a cualquier ocasión, de 6 a 10 personas.',
    inStock: false,
    rating: 4.7,
    reviews: 203
  },
  {
    id: '6',
    name: 'Mesa de Noche Moderna',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    category: 'Dormitorio',
    material: 'MDF Lacado',
    dimensions: '45cm x 35cm x 55cm',
    description: 'Mesa de noche con diseño contemporáneo y cajón con cierre suave.',
    inStock: true,
    rating: 4.4,
    reviews: 78
  }
];