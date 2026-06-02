'use client';

import React, { useState, useTransition } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, Grid, RotateCcw, Heart, Star, ShoppingBag, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/store/useCart';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  imageUrls: string[];
  categoryName: string;
  material: string;
  purity: string;
  stones: string;
  sku: string;
  inventory: number;
  rating: number;
  reviewsCount: number;
}

interface Category {
  id: string;
  name: string;
  slug: string;
  _count: { products: number };
}

interface CatalogClientProps {
  initialProducts: Product[];
  categories: Category[];
  activeFilters: {
    category: string;
    material: string;
    stones: string;
    minPrice: string;
    maxPrice: string;
    search: string;
    sortBy: string;
    wishlist: boolean;
  };
}

export default function CatalogClient({
  initialProducts,
  categories,
  activeFilters,
}: CatalogClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const { addToCart, toggleWishlist, isInWishlist, wishlist } = useCart();
  const [showFilters, setShowFilters] = useState(true);
  const [searchVal, setSearchVal] = useState(activeFilters.search);

  // Filter lists options
  const materials = ['Ouro Amarelo', 'Ouro Branco', 'Ouro Rosa', 'Platina'];
  const stones = ['Diamante', 'Esmeralda', 'Rubi', 'Pérola Negra', 'Nenhuma'];

  // Helper to build queries and push router
  const updateQuery = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === 'all' || value === '') {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  };

  const handleResetFilters = () => {
    setSearchVal('');
    startTransition(() => {
      router.push(pathname);
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateQuery('search', searchVal);
  };

  const toggleWishlistFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (activeFilters.wishlist) {
      params.delete('wishlist');
    } else {
      params.set('wishlist', 'true');
    }
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  };

  // If wishlist filter is active, client-side filter products by user wishlist state
  const displayedProducts = activeFilters.wishlist
    ? initialProducts.filter((p) => wishlist.includes(p.id))
    : initialProducts;

  const formattedBRL = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(val);
  };

  return (
    <div className="py-12 max-w-7xl mx-auto px-6 relative z-10 flex-1 flex flex-col">
      
      {/* Editorial Header */}
      <div className="text-center space-y-4 mb-16">
        <span className="text-[10px] text-gold-premium tracking-[0.4em] font-semibold uppercase">Catálogo de Joias</span>
        <h1 className="font-luxury-title text-4xl sm:text-6xl text-white font-light tracking-wide">
          {activeFilters.wishlist ? 'Minha Lista de Desejos' : 'Coleções Eternas'}
        </h1>
        <p className="text-zinc-400 text-xs sm:text-sm font-light max-w-md mx-auto leading-relaxed">
          {activeFilters.wishlist 
            ? 'Suas joias e relógios favoritos salvos em sua galeria de prestígio.'
            : 'Filtre e selecione os mais nobres metais e gemas certificadas.'}
        </p>
      </div>

      {/* Catalog Search & Controls Panel */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center pb-8 border-b border-white/5 mb-10">
        
        {/* Search bar */}
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-96 flex">
          <input
            type="text"
            placeholder="Buscar solitários, esmeraldas..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full bg-white/[0.02] border border-white/10 text-white placeholder-zinc-500 text-xs px-4 py-3 focus:outline-none focus:border-gold-premium/40 tracking-wide"
          />
          <button type="submit" className="absolute right-3 top-3 text-zinc-400 hover:text-gold-premium transition-colors">
            <Search className="w-4 h-4" />
          </button>
        </form>

        {/* Action controls */}
        <div className="flex flex-wrap gap-4 w-full md:w-auto justify-end">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-3 bg-white/[0.02] border border-white/10 hover:border-gold-premium/30 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-gold-premium" />
            <span>Filtros {showFilters ? 'Ativos' : 'Ocultos'}</span>
          </button>

          <button
            onClick={toggleWishlistFilter}
            className={`flex items-center gap-2 px-4 py-3 border text-xs font-semibold uppercase tracking-wider transition-colors ${
              activeFilters.wishlist
                ? 'border-gold-premium bg-gold-premium text-black'
                : 'bg-white/[0.02] border-white/10 hover:border-gold-premium/30 text-white'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${activeFilters.wishlist ? 'fill-black' : 'text-gold-premium'}`} />
            <span>Favoritos ({wishlist.length})</span>
          </button>

          {/* Sort selection */}
          <select
            value={activeFilters.sortBy}
            onChange={(e) => updateQuery('sortBy', e.target.value)}
            className="bg-[#0f0f0f] border border-white/10 text-white text-xs px-4 py-3 focus:outline-none focus:border-gold-premium/40 tracking-wider font-semibold uppercase"
          >
            <option value="newest">Mais Recentes</option>
            <option value="price_asc">Preço: Menor para Maior</option>
            <option value="price_desc">Preço: Maior para Menor</option>
            <option value="name_asc">Ordem Alfabética</option>
          </select>
        </div>
      </div>

      {/* Main Catalog Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 items-start">
        
        {/* Sidebar Filters Drawer */}
        <AnimatePresence>
          {showFilters && (
            <motion.aside
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="lg:col-span-3 space-y-8 lg:sticky lg:top-28"
            >
              <div className="glass-panel p-6 space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-white/5">
                  <h3 className="text-white text-xs uppercase tracking-widest font-bold">Filtros de Luxo</h3>
                  <button onClick={handleResetFilters} className="text-zinc-500 hover:text-gold-premium transition-colors flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider">
                    <RotateCcw className="w-3 h-3" /> Limpar
                  </button>
                </div>

                {/* Categories */}
                <div className="space-y-3">
                  <h4 className="text-white text-[10px] uppercase tracking-widest font-semibold text-zinc-400">Categoria</h4>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => updateQuery('category', 'all')}
                      className={`text-left text-xs tracking-wide py-1.5 transition-colors ${
                        activeFilters.category === 'all' ? 'text-gold-premium font-semibold' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      Todas as Peças
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => updateQuery('category', cat.slug)}
                        className={`text-left text-xs tracking-wide py-1.5 flex justify-between items-center transition-colors ${
                          activeFilters.category === cat.slug ? 'text-gold-premium font-semibold' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        <span>{cat.name}</span>
                        <span className="text-[10px] text-zinc-600 bg-white/5 px-1.5 py-0.5">{cat._count.products}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Material Filter */}
                <div className="space-y-3 pt-4 border-t border-white/5">
                  <h4 className="text-white text-[10px] uppercase tracking-widest font-semibold text-zinc-400">Metal Nobre</h4>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => updateQuery('material', 'all')}
                      className={`text-left text-xs py-1 transition-colors ${
                        activeFilters.material === 'all' ? 'text-gold-premium font-semibold' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      Todos os Metais
                    </button>
                    {materials.map((m) => (
                      <button
                        key={m}
                        onClick={() => updateQuery('material', m)}
                        className={`text-left text-xs py-1 transition-colors ${
                          activeFilters.material === m ? 'text-gold-premium font-semibold' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Stones Filter */}
                <div className="space-y-3 pt-4 border-t border-white/5">
                  <h4 className="text-white text-[10px] uppercase tracking-widest font-semibold text-zinc-400">Gemas</h4>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => updateQuery('stones', 'all')}
                      className={`text-left text-xs py-1 transition-colors ${
                        activeFilters.stones === 'all' ? 'text-gold-premium font-semibold' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      Todas as Gemas
                    </button>
                    {stones.map((s) => (
                      <button
                        key={s}
                        onClick={() => updateQuery('stones', s)}
                        className={`text-left text-xs py-1 transition-colors ${
                          activeFilters.stones === s ? 'text-gold-premium font-semibold' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div className="space-y-3 pt-4 border-t border-white/5">
                  <h4 className="text-white text-[10px] uppercase tracking-widest font-semibold text-zinc-400">Faixa de Preço</h4>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Mín"
                      value={activeFilters.minPrice}
                      onChange={(e) => updateQuery('minPrice', e.target.value)}
                      className="w-1/2 bg-white/[0.02] border border-white/10 text-white text-xs px-2.5 py-1.5 focus:outline-none focus:border-gold-premium/40"
                    />
                    <input
                      type="number"
                      placeholder="Máx"
                      value={activeFilters.maxPrice}
                      onChange={(e) => updateQuery('maxPrice', e.target.value)}
                      className="w-1/2 bg-white/[0.02] border border-white/10 text-white text-xs px-2.5 py-1.5 focus:outline-none focus:border-gold-premium/40"
                    />
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Product Listings Grid */}
        <div className={`flex-1 ${showFilters ? 'lg:col-span-9' : 'lg:col-span-12'} transition-all duration-300`}>
          
          {/* Skeleton Load Indicator */}
          {isPending ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="glass-panel p-4 h-[480px] flex flex-col justify-between animate-pulse">
                  <div className="w-full h-[280px] bg-white/5" />
                  <div className="space-y-2 mt-4">
                    <div className="h-3 bg-white/5 w-1/3" />
                    <div className="h-4 bg-white/5 w-2/3" />
                    <div className="h-3 bg-white/5 w-1/2" />
                  </div>
                  <div className="flex justify-between items-center mt-6">
                    <div className="h-5 bg-white/5 w-1/4" />
                    <div className="h-8 bg-white/5 w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : displayedProducts.length === 0 ? (
            <div className="py-24 text-center space-y-4">
              <Compass className="w-12 h-12 text-gold-premium mx-auto opacity-50" />
              <h3 className="text-white text-lg font-luxury-title uppercase tracking-widest">Nenhuma relíquia encontrada</h3>
              <p className="text-zinc-500 text-xs max-w-sm mx-auto">Tente ajustar seus critérios de busca, metais ou seleções de gemas.</p>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2 border border-gold-premium text-gold-premium hover:bg-gold-premium hover:text-black transition-all text-xs uppercase tracking-widest font-semibold"
              >
                Limpar Todos os Filtros
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {displayedProducts.map((product) => {
                  const isFavorited = isInWishlist(product.id);
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      key={product.id}
                      className="glass-panel glass-panel-hover p-4 group relative flex flex-col justify-between h-[480px] transition-all duration-500 hover:shadow-lg"
                    >
                      {/* Heart Wishlist Trigger */}
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="absolute top-6 right-6 z-20 text-zinc-500 hover:text-gold-premium transition-colors cursor-pointer p-1"
                        title={isFavorited ? 'Remover dos favoritos' : 'Favoritar'}
                      >
                        <Heart className={`w-5 h-5 transition-all ${isFavorited ? 'fill-gold-premium text-gold-premium' : ''}`} />
                      </button>

                      {/* Diamond label */}
                      <span className="absolute top-6 left-6 text-[8px] uppercase tracking-widest text-gold-premium bg-gold-premium/5 border border-gold-premium/20 px-2 py-0.5 font-semibold">
                        GIA Certificado
                      </span>

                      {/* Image Container */}
                      <div className="relative w-full h-[250px] bg-zinc-950 overflow-hidden mt-6 mb-4 flex items-center justify-center">
                        <Link href={`/product/${product.slug}`} className="w-full h-full block">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.imageUrls[0]}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-1000 opacity-80 group-hover:opacity-100"
                          />
                        </Link>
                      </div>

                      {/* Specs */}
                      <div className="space-y-2">
                        <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-semibold block">
                          {product.categoryName} • {product.material}
                        </span>

                        <h3 className="text-white text-xs font-semibold tracking-wide group-hover:text-gold-premium transition-colors duration-300 truncate">
                          <Link href={`/product/${product.slug}`}>{product.name}</Link>
                        </h3>

                        <div className="flex items-center gap-1.5 text-zinc-400 text-xs">
                          <Star className="w-3.5 h-3.5 fill-gold-premium text-gold-premium" />
                          <span className="font-semibold text-white text-[10px]">{product.rating.toFixed(1)}</span>
                          <span className="text-[9px] text-zinc-600">({product.reviewsCount})</span>
                        </div>

                        <div className="flex justify-between items-center pt-2">
                          <span className="text-gold-premium text-sm font-bold">
                            {formattedBRL(product.price)}
                          </span>
                          
                          <button
                            onClick={() => addToCart({
                              id: product.id,
                              name: product.name,
                              slug: product.slug,
                              price: product.price,
                              imageUrl: product.imageUrls[0],
                              sku: product.sku,
                              inventory: product.inventory
                            }, 1)}
                            className="text-[9px] font-bold uppercase tracking-widest text-white hover:text-gold-premium transition-colors py-2 px-2.5 border border-white/10 hover:border-gold-premium/40 bg-white/[0.01]"
                          >
                            Comprar
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
