import React from 'react';
import CatalogClient from '@/components/CatalogClient';
import { getJewelries, getCategories } from '@/lib/dbService';

export const dynamic = 'force-dynamic';

interface PageProps {
  searchParams: Promise<{
    category?: string;
    material?: string;
    stones?: string;
    minPrice?: string;
    maxPrice?: string;
    search?: string;
    sortBy?: string;
    wishlist?: string;
  }>;
}

export default async function CatalogPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  
  // Format filters
  const categoryId = resolvedParams.category || 'all';
  const material = resolvedParams.material || 'all';
  const stones = resolvedParams.stones || 'all';
  const minPrice = resolvedParams.minPrice ? parseFloat(resolvedParams.minPrice) : undefined;
  const maxPrice = resolvedParams.maxPrice ? parseFloat(resolvedParams.maxPrice) : undefined;
  const search = resolvedParams.search || '';
  const sortBy = resolvedParams.sortBy || 'newest';
  const wishlistOnly = resolvedParams.wishlist === 'true';

  // Fetch from database/fallback
  const allProducts = await getJewelries({
    categoryId,
    material,
    stones,
    minPrice,
    maxPrice,
    search,
    sortBy,
  });
  
  const categories = await getCategories();

  return (
    <CatalogClient
      initialProducts={allProducts}
      categories={categories}
      activeFilters={{
        category: categoryId,
        material,
        stones,
        minPrice: resolvedParams.minPrice || '',
        maxPrice: resolvedParams.maxPrice || '',
        search,
        sortBy,
        wishlist: wishlistOnly,
      }}
    />
  );
}
