import React from 'react';
import HomeClient from '@/components/HomeClient';
import { getJewelries } from '@/lib/dbService';

// Force dynamic page rendering to ensure database updates reflect instantly
export const dynamic = 'force-dynamic';

export default async function Home() {
  const products = await getJewelries();
  
  return <HomeClient products={products} />;
}
