/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
  category: 'Hair' | 'Skin' | 'Nails' | 'Massage';
}

export interface Bundle {
  id: string;
  name: string;
  price: number;
  services: string[]; // names of services
  description: string;
  discount: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
}

export const SERVICES: Service[] = [
  { id: '1', name: 'Premium Haircut', price: 500, duration: '45 mins', description: 'Expert styling and precision cutting.', category: 'Hair' },
  { id: '2', name: 'Hair Spa & Treatment', price: 1200, duration: '60 mins', description: 'Deep conditioning and rejuvenation.', category: 'Hair' },
  { id: '3', name: 'Glowing Facial', price: 1500, duration: '90 mins', description: 'Signature facial for a radiant look.', category: 'Skin' },
  { id: '4', name: 'Luxury Pedicure', price: 800, duration: '45 mins', description: 'Relaxing foot soak and grooming.', category: 'Nails' },
  { id: '5', name: 'Bridal Makeup', price: 5000, duration: '180 mins', description: 'Complete transformation for your special day.', category: 'Skin' },
];

export const BUNDLES: Bundle[] = [
  {
    id: 'b1',
    name: 'Total Refresh Bundle',
    price: 2000,
    services: ['Haircut', 'Hair Spa', 'Facial'],
    description: 'Complete makeover for a fresh new you.',
    discount: '25% OFF'
  },
  {
    id: 'b2',
    name: 'Bridal Glow Pack',
    price: 6500,
    services: ['Bridal Makeup', 'Facial', 'Pedicure'],
    description: 'Ultimate bridal preparation package.',
    discount: '15% OFF'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Nzeilule Disuang',
    rating: 5,
    text: 'I really love the detailings of the service ❤️ the staff, the environment is so comforting. Thank you so much, I’ll definitely visit soon again! 😇',
    date: '1 year ago'
  },
  {
    id: 't2',
    name: 'Gowramma',
    rating: 5,
    text: 'Good services best offers providing thanku shaini',
    date: '1 year ago'
  },
  {
    id: 't3',
    name: 'Chinna thayi',
    rating: 5,
    text: 'Good services very nice propriter given discounts',
    date: '1 year ago'
  }
];

export const PORTFOLIO_IMAGES = [
  { url: 'https://picsum.photos/seed/hair1/800/1000', title: 'Elegant Curls', category: 'Hair' },
  { url: 'https://picsum.photos/seed/makeup1/800/1000', title: 'Evening Glow', category: 'Makeup' },
  { url: 'https://picsum.photos/seed/nails1/800/1000', title: 'Serene Pastels', category: 'Nails' },
  { url: 'https://picsum.photos/seed/facial1/800/1000', title: 'Rejuvenated Skin', category: 'Skin' },
  { url: 'https://picsum.photos/seed/hair2/800/1000', title: 'Precision Cut', category: 'Hair' },
  { url: 'https://picsum.photos/seed/makeup2/800/1000', title: 'Bridal Elegance', category: 'Makeup' },
];
