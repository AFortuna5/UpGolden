import React from 'react';
import { notFound } from 'next/navigation';
import ProductClient from '@/components/ProductClient';
import { getJewelryBySlug, getJewelries } from '@/lib/dbService';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  
  const product = await getJewelryBySlug(slug);
  
  if (!product) {
    notFound();
  }

  // Fetch related products (e.g. products in the same category)
  const allProducts = await getJewelries();
  const relatedProducts = allProducts
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 3);

  return (
    <ProductClient
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}
