import { prisma } from '@/lib/prisma';
import { ProductFilters, ProductQueryResult } from '@/types/product';

/**
 * SERVER STATE SERVICE
 * --------------------
 * Reads product records directly from Neon PostgreSQL using Prisma.
 * Data ownership remains on the server and is fetched inside Server Components (app/products/page.tsx).
 * Includes auto-retry handling for serverless database cold-start wakeups.
 */
export async function getProducts(filters: ProductFilters, retries = 2): Promise<ProductQueryResult> {
  const page = Math.max(1, Number(filters.page) || 1);
  const limit = Math.max(1, Number(filters.limit) || 8);
  const skip = (page - 1) * limit;

  // Build dynamic Prisma WHERE clause based on URL State parameters
  const where: any = {};

  if (filters.search && filters.search.trim() !== '') {
    where.OR = [
      { name: { contains: filters.search.trim(), mode: 'insensitive' } },
      { description: { contains: filters.search.trim(), mode: 'insensitive' } },
      { category: { contains: filters.search.trim(), mode: 'insensitive' } },
    ];
  }

  if (filters.category && filters.category.trim() !== '' && filters.category.toLowerCase() !== 'all') {
    where.category = { equals: filters.category.trim(), mode: 'insensitive' };
  }

  // Build Prisma ORDER BY clause based on URL sorting option
  let orderBy: any = { createdAt: 'desc' };
  if (filters.sort === 'price-asc') orderBy = { price: 'asc' };
  else if (filters.sort === 'price-desc') orderBy = { price: 'desc' };
  else if (filters.sort === 'rating-desc') orderBy = { rating: 'desc' };
  else if (filters.sort === 'name-asc') orderBy = { name: 'asc' };

  try {
    const [products, totalProducts, rawCategories] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take: limit,
      }),
      prisma.product.count({ where }),
      prisma.product.groupBy({
        by: ['category'],
        _count: { category: true },
      }),
    ]);

    const categories = rawCategories.map((c) => c.category);
    const totalPages = Math.ceil(totalProducts / limit) || 1;

    return {
      products,
      totalProducts,
      totalPages,
      currentPage: page,
      categories,
    };
  } catch (error: any) {
    // Handle Neon serverless cold-start wakeup delay with retry
    if (retries > 0 && (error.code === 'P1001' || error.message?.includes("Can't reach database"))) {
      console.warn(`Neon DB cold start detected. Retrying connection... (${retries} retries left)`);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return getProducts(filters, retries - 1);
    }

    console.error('Failed to query products from PostgreSQL:', error);
    return {
      products: [],
      totalProducts: 0,
      totalPages: 1,
      currentPage: 1,
      categories: ['Electronics', 'Fashion', 'Footwear', 'Home & Kitchen', 'Furniture', 'Audio'],
    };
  }
}
