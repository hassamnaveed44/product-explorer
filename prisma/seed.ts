import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const initialProducts = [
  {
    name: 'Pro Wireless Noise-Canceling Headphones',
    description: 'Immersive sound quality with active noise cancellation, 30-hour battery life, and ultra-soft memory foam earcups.',
    price: 299.99,
    category: 'Electronics',
    rating: 4.8,
    reviewCount: 142,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    stock: 25,
  },
  {
    name: 'Ultra Slim Smartwatch Series 7',
    description: 'Sleek fitness smartwatch featuring crisp AMOLED display, heart rate monitor, GPS tracking, and 7-day battery life.',
    price: 199.50,
    category: 'Electronics',
    rating: 4.6,
    reviewCount: 98,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    stock: 40,
  },
  {
    name: 'Ergonomic Mechanical Gaming Keyboard',
    description: 'RGB backlit mechanical keyboard with customizable tactile switches, aluminum top plate, and detachable wrist rest.',
    price: 129.99,
    category: 'Electronics',
    rating: 4.7,
    reviewCount: 210,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80',
    stock: 18,
  },
  {
    name: 'Precision Wireless Optical Gaming Mouse',
    description: 'Ultra-lightweight gaming mouse with 26,000 DPI sensor, programmable buttons, and zero-latency wireless connection.',
    price: 79.99,
    category: 'Electronics',
    rating: 4.5,
    reviewCount: 86,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80',
    stock: 35,
  },
  {
    name: 'Minimalist Leather Urban Backpack',
    description: 'Water-resistant genuine leather backpack with dedicated 15-inch laptop compartment and hidden anti-theft pockets.',
    price: 149.00,
    category: 'Fashion',
    rating: 4.9,
    reviewCount: 74,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    stock: 15,
  },
  {
    name: 'Classic Vintage Aviator Sunglasses',
    description: 'Polarized UV400 aviator sunglasses built with durable titanium frames and anti-glare lens technology.',
    price: 85.00,
    category: 'Fashion',
    rating: 4.4,
    reviewCount: 63,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80',
    stock: 50,
  },
  {
    name: 'Breathable Knit Performance Sneakers',
    description: 'Lightweight running sneakers engineered with responsive cushioning soles and breathable engineered mesh upper.',
    price: 119.95,
    category: 'Footwear',
    rating: 4.7,
    reviewCount: 185,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    stock: 30,
  },
  {
    name: 'Premium Leather Casual Loafers',
    description: 'Handcrafted Italian leather loafers designed for all-day comfort with cushioned insoles and durable rubber outsoles.',
    price: 165.00,
    category: 'Footwear',
    rating: 4.6,
    reviewCount: 42,
    image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=800&q=80',
    stock: 12,
  },
  {
    name: 'Smart Stainless Steel Electric Kettle',
    description: 'Precision temperature control electric kettle with rapid boiling capability, keep-warm feature, and LED display.',
    price: 89.99,
    category: 'Home & Kitchen',
    rating: 4.8,
    reviewCount: 112,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f6?w=800&q=80',
    stock: 22,
  },
  {
    name: 'Aromatherapy Essential Oil Diffuser',
    description: 'Ultrasonic whisper-quiet mist diffuser featuring 7 ambient LED lights, auto shut-off, and mist timer settings.',
    price: 39.99,
    category: 'Home & Kitchen',
    rating: 4.3,
    reviewCount: 156,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80',
    stock: 45,
  },
  {
    name: 'Ergonomic Mesh Swivel Desk Chair',
    description: 'Breathable mesh executive office chair with dynamic lumbar support, 3D adjustable armrests, and recline function.',
    price: 249.99,
    category: 'Furniture',
    rating: 4.6,
    reviewCount: 93,
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?w=800&q=80',
    stock: 10,
  },
  {
    name: 'Modern Solid Wood Coffee Table',
    description: 'Hand-finished walnut wood coffee table featuring clean Scandinavian lines and sturdy black steel legs.',
    price: 210.00,
    category: 'Furniture',
    rating: 4.9,
    reviewCount: 38,
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&q=80',
    stock: 8,
  },
  {
    name: 'High-Fidelity Studio Monitor Speakers',
    description: 'Professional desktop studio monitors producing crisp highs, rich mid-range audio, and deep punchy bass.',
    price: 279.00,
    category: 'Audio',
    rating: 4.8,
    reviewCount: 67,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&q=80',
    stock: 14,
  },
  {
    name: 'Portable Waterproof Bluetooth Speaker',
    description: 'Rugged IPX7 waterproof outdoor Bluetooth speaker delivering 360-degree sound with 24 hours of continuous playback.',
    price: 69.95,
    category: 'Audio',
    rating: 4.5,
    reviewCount: 310,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80',
    stock: 60,
  },
  {
    name: '4K Ultra HD Streaming Action Camera',
    description: 'Compact action camera capturing 4K 60fps video with advanced stabilization, waterproof casing, and dual screens.',
    price: 189.99,
    category: 'Electronics',
    rating: 4.4,
    reviewCount: 88,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80',
    stock: 20,
  },
  {
    name: 'Stainless Steel Insulated Water Bottle',
    description: 'Double-wall vacuum insulated thermal flask keeping beverages icy cold for 24 hours or piping hot for 12 hours.',
    price: 34.50,
    category: 'Home & Kitchen',
    rating: 4.9,
    reviewCount: 240,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80',
    stock: 80,
  }
];

async function main() {
  console.log('Seeding database...');
  await prisma.product.deleteMany({});
  
  for (const product of initialProducts) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log(`Successfully seeded ${initialProducts.length} products to Neon PostgreSQL!`);
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
