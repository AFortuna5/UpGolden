import prisma from './db';
import { mockCategories, mockJewelries, MockJewelry } from './mockData';

export async function isDbConnected(): Promise<boolean> {
  try {
    // Attempt a quick, lightweight query
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch (error) {
    return false;
  }
}

export async function getCategories() {
  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { products: true }
        }
      }
    });
    if (categories.length === 0) {
      // Fallback if seeded data is missing but database is running
      return mockCategories.map(c => ({
        ...c,
        _count: { products: mockJewelries.filter(j => j.categoryId === c.id).length }
      }));
    }
    return categories;
  } catch (error) {
    console.warn('Database offline, using mock categories fallback.');
    return mockCategories.map(c => ({
      ...c,
      _count: { products: mockJewelries.filter(j => j.categoryId === c.id).length }
    }));
  }
}

export async function getJewelries(filters?: {
  categoryId?: string;
  material?: string;
  stones?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sortBy?: string;
}) {
  try {
    const where: any = { active: true };
    
    if (filters?.categoryId && filters.categoryId !== 'all') {
      where.categoryId = filters.categoryId;
    }
    if (filters?.material && filters.material !== 'all') {
      where.material = filters.material;
    }
    if (filters?.stones && filters.stones !== 'all') {
      where.stones = filters.stones;
    }
    if (filters?.minPrice !== undefined || filters?.maxPrice !== undefined) {
      where.price = {};
      if (filters.minPrice !== undefined) where.price.gte = filters.minPrice;
      if (filters.maxPrice !== undefined) where.price.lte = filters.maxPrice;
    }
    if (filters?.search) {
      where.OR = [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
        { sku: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    let orderBy: any = { createdAt: 'desc' };
    if (filters?.sortBy) {
      if (filters.sortBy === 'price_asc') orderBy = { price: 'asc' };
      else if (filters.sortBy === 'price_desc') orderBy = { price: 'desc' };
      else if (filters.sortBy === 'name_asc') orderBy = { name: 'asc' };
    }

    const items = await prisma.jewelry.findMany({
      where,
      orderBy,
      include: {
        category: true,
        reviews: true,
      }
    });

    return items.map(item => ({
      id: item.id,
      name: item.name,
      slug: item.slug,
      description: item.description,
      price: item.price,
      imageUrls: item.imageUrls,
      categoryId: item.categoryId,
      categoryName: item.category.name,
      material: item.material,
      purity: item.purity,
      stones: item.stones,
      weight: item.weight,
      certificate: item.certificate,
      warranty: item.warranty,
      sku: item.sku,
      inventory: item.inventory,
      rating: item.reviews.length > 0 ? (item.reviews.reduce((acc, r) => acc + r.rating, 0) / item.reviews.length) : 5.0,
      reviewsCount: item.reviews.length
    }));
  } catch (error) {
    console.warn('Database offline, using mock jewelry fallback.');
    let items = [...mockJewelries];

    if (filters?.categoryId && filters.categoryId !== 'all') {
      // Handle slug or category id
      const cat = mockCategories.find(c => c.id === filters.categoryId || c.slug === filters.categoryId);
      if (cat) {
        items = items.filter(j => j.categoryId === cat.id);
      }
    }
    if (filters?.material && filters.material !== 'all') {
      items = items.filter(j => j.material.toLowerCase() === filters.material?.toLowerCase());
    }
    if (filters?.stones && filters.stones !== 'all') {
      items = items.filter(j => j.stones.toLowerCase().includes(filters.stones?.toLowerCase() || ''));
    }
    if (filters?.minPrice !== undefined) {
      items = items.filter(j => j.price >= (filters.minPrice || 0));
    }
    if (filters?.maxPrice !== undefined) {
      items = items.filter(j => j.price <= (filters.maxPrice || Infinity));
    }
    if (filters?.search) {
      const searchLower = filters.search.toLowerCase();
      items = items.filter(j => 
        j.name.toLowerCase().includes(searchLower) || 
        j.description.toLowerCase().includes(searchLower) ||
        j.sku.toLowerCase().includes(searchLower)
      );
    }
    if (filters?.sortBy) {
      if (filters.sortBy === 'price_asc') {
        items.sort((a, b) => a.price - b.price);
      } else if (filters.sortBy === 'price_desc') {
        items.sort((a, b) => b.price - a.price);
      } else if (filters.sortBy === 'name_asc') {
        items.sort((a, b) => a.name.localeCompare(b.name));
      }
    }

    return items;
  }
}

export async function getJewelryBySlug(slug: string) {
  try {
    const item = await prisma.jewelry.findUnique({
      where: { slug },
      include: {
        category: true,
        reviews: {
          include: {
            user: {
              select: { name: true }
            }
          }
        }
      }
    });

    if (!item) return null;

    return {
      id: item.id,
      name: item.name,
      slug: item.slug,
      description: item.description,
      price: item.price,
      imageUrls: item.imageUrls,
      categoryId: item.categoryId,
      categoryName: item.category.name,
      material: item.material,
      purity: item.purity,
      stones: item.stones,
      weight: item.weight,
      certificate: item.certificate,
      warranty: item.warranty,
      sku: item.sku,
      inventory: item.inventory,
      rating: item.reviews.length > 0 ? (item.reviews.reduce((acc, r) => acc + r.rating, 0) / item.reviews.length) : 5.0,
      reviewsCount: item.reviews.length,
      reviews: item.reviews.map(r => ({
        id: r.id,
        userName: r.user.name,
        rating: r.rating,
        comment: r.comment,
        createdAt: r.createdAt.toISOString()
      }))
    };
  } catch (error) {
    console.warn('Database offline, using mock jewelry by slug fallback.');
    const item = mockJewelries.find(j => j.slug === slug);
    if (!item) return null;

    return {
      ...item,
      reviews: [
        {
          id: 'rev-mock-1',
          userName: 'Sophia Loren',
          rating: 5,
          comment: 'Absolutamente deslumbrante. O brilho dos materiais sob a luz do dia é fascinante. O certificado de garantia e a embalagem de couro premium completam a experiência de luxo.',
          createdAt: new Date().toISOString()
        }
      ]
    };
  }
}
