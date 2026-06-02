'use client';

import React, { useState, MouseEvent } from 'react';
import { useCart } from '@/store/useCart';
import { Star, Shield, Gem, Award, Truck, ShieldCheck, Heart, Plus, Minus, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface ProductDetail {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  imageUrls: string[];
  categoryId: string;
  categoryName: string;
  material: string;
  purity: string;
  stones: string;
  weight: number;
  certificate: string;
  warranty: string;
  sku: string;
  inventory: number;
  rating: number;
  reviewsCount: number;
  reviews: Review[];
}

interface RelatedProduct {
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
}

interface ProductClientProps {
  product: ProductDetail;
  relatedProducts: RelatedProduct[];
}

export default function ProductClient({ product, relatedProducts }: ProductClientProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorited, setIsFavorited] = useState(isInWishlist(product.id));

  // Zoom states
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ transform: 'scale(1) translate(0px, 0px)' });

  // Shipping states
  const [postalInput, setPostalInput] = useState('');
  const [shippingResult, setShippingResult] = useState<string | null>(null);

  const handleZoom = (e: MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    
    // Transform coordinates so that moving the cursor pans the image in reverse
    const moveX = (50 - x) * 0.8;
    const moveY = (50 - y) * 0.8;

    setZoomStyle({
      transform: `scale(1.8) translate(${moveX}%, ${moveY}%)`,
      transition: 'transform 0.05s ease-out',
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transform: 'scale(1) translate(0px, 0px)',
      transition: 'transform 0.3s ease-out',
    });
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product.id);
    setIsFavorited(!isFavorited);
  };

  const simulateShipping = (e: React.FormEvent) => {
    e.preventDefault();
    if (postalInput.length >= 8) {
      setShippingResult('SEDEX Blindado Assegurado: Grátis (Entrega em 2 a 4 dias úteis)');
    } else {
      setShippingResult('Formato de CEP inválido.');
    }
  };

  const formattedBRL = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(val);
  };

  return (
    <div className="py-12 max-w-7xl mx-auto px-6 relative z-10">
      
      {/* Dynamic breadcrumb */}
      <div className="text-zinc-500 text-xs mb-8 uppercase tracking-widest flex items-center gap-2">
        <Link href="/" className="hover:text-gold-premium transition-colors">Home</Link>
        <span>/</span>
        <Link href="/catalog" className="hover:text-gold-premium transition-colors">Coleções</Link>
        <span>/</span>
        <Link href={`/catalog?category=${product.categoryId}`} className="hover:text-gold-premium transition-colors">{product.categoryName}</Link>
        <span>/</span>
        <span className="text-zinc-300 font-medium truncate">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-20 border-b border-white/5">
        
        {/* Left Col - Media Gallery */}
        <div className="lg:col-span-7 grid grid-cols-12 gap-4">
          {/* Thumbnails list */}
          <div className="col-span-2 flex flex-col gap-3">
            {product.imageUrls.map((url, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(index)}
                className={`w-full aspect-square border overflow-hidden bg-zinc-950/40 relative cursor-pointer ${
                  activeImage === index ? 'border-gold-premium' : 'border-white/5 hover:border-white/20'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Master Zoom Display */}
          <div
            onMouseMove={handleZoom}
            onMouseLeave={handleMouseLeave}
            className="col-span-10 aspect-square overflow-hidden bg-zinc-950/40 border border-white/5 relative cursor-zoom-in"
          >
            {/* Shimmer Light reflection */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full animate-[pulse_6s_infinite] pointer-events-none z-10" />
            
            {/* Master Image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.imageUrls[activeImage]}
              alt={product.name}
              style={zoomStyle}
              className="w-full h-full object-cover transition-transform origin-center"
            />
          </div>
        </div>

        {/* Right Col - Details & Operations */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Specifications */}
          <div className="space-y-4">
            <span className="text-[10px] text-gold-premium font-bold tracking-[0.3em] uppercase block">
              Coleção de Prestígio • {product.material}
            </span>
            <h1 className="font-luxury-title text-3xl sm:text-4xl lg:text-5xl text-white font-light tracking-wide leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 py-2 border-y border-white/5">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-gold-premium text-gold-premium" />
                <span className="font-semibold text-white text-sm">{product.rating.toFixed(1)}</span>
                <span className="text-zinc-500 text-xs">({product.reviewsCount} Avaliação)</span>
              </div>
              <div className="w-px h-3 bg-white/10" />
              <span className="text-zinc-500 text-xs tracking-wider uppercase font-semibold">SKU: {product.sku}</span>
            </div>
          </div>

          {/* Pricing & Guarantee tag */}
          <div className="space-y-2">
            <span className="text-zinc-500 text-xs uppercase tracking-widest block font-medium">Preço Exclusivo</span>
            <div className="flex items-baseline gap-4">
              <span className="text-gold-premium text-3xl sm:text-4xl font-semibold">
                {formattedBRL(product.price)}
              </span>
            </div>
            <p className="text-[11px] text-zinc-400">
              Ou em até <strong className="text-white">10x de {formattedBRL(product.price / 10)}</strong> sem juros no cartão com seguro total contra roubo e extravio.
            </p>
          </div>

          {/* Description */}
          <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed">
            {product.description}
          </p>

          {/* Premium Specs Grid */}
          <div className="glass-panel p-5 grid grid-cols-2 gap-y-4 gap-x-6">
            <div>
              <span className="text-[9px] uppercase tracking-wider text-zinc-500 block">Metal</span>
              <span className="text-xs text-white font-medium">{product.material} {product.purity}</span>
            </div>
            <div>
              <span className="text-[9px] uppercase tracking-wider text-zinc-500 block">Gemas Nobres</span>
              <span className="text-xs text-white font-medium">{product.stones}</span>
            </div>
            <div>
              <span className="text-[9px] uppercase tracking-wider text-zinc-500 block">Peso Estimado</span>
              <span className="text-xs text-white font-medium">{product.weight.toFixed(2)}g</span>
            </div>
            <div>
              <span className="text-[9px] uppercase tracking-wider text-zinc-500 block">Certificado</span>
              <span className="text-xs text-gold-premium font-semibold underline decoration-gold-premium/40">{product.certificate}</span>
            </div>
          </div>

          {/* Actions: Quantity + Cart Add + Wishlist */}
          <div className="space-y-4 pt-2">
            <div className="flex gap-4">
              {/* Quantity selector */}
              <div className="flex items-center border border-white/10 bg-black/40">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-zinc-400 hover:text-white transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-sm font-medium text-white px-3 min-w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.inventory, quantity + 1))}
                  className="p-3 text-zinc-400 hover:text-white transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                onClick={() => addToCart({
                  id: product.id,
                  name: product.name,
                  slug: product.slug,
                  price: product.price,
                  imageUrl: product.imageUrls[0],
                  sku: product.sku,
                  inventory: product.inventory
                }, quantity)}
                className="flex-1 py-4 text-center bg-gold-premium hover:bg-gold-premium/90 text-black font-semibold text-xs uppercase tracking-widest transition-all rounded-none relative overflow-hidden group shadow-lg shadow-gold-premium/10 border-sweep"
              >
                <span className="relative z-10">Adicionar à Sacola</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>

              {/* Wishlist Button */}
              <button
                onClick={handleWishlistToggle}
                className={`p-4 border transition-all cursor-pointer ${
                  isFavorited
                    ? 'border-gold-premium bg-gold-premium/10 text-gold-premium'
                    : 'border-white/10 text-zinc-400 hover:text-gold-premium hover:border-gold-premium/30'
                }`}
                title="Favoritar"
              >
                <Heart className={`w-5 h-5 ${isFavorited ? 'fill-gold-premium' : ''}`} />
              </button>
            </div>

            {/* Inventory indicator */}
            <div className="flex justify-between items-center text-[10px] text-zinc-500 tracking-wide px-1">
              <span>Disponibilidade: <strong className="text-emerald-400 font-medium">Em Estoque</strong></span>
              <span>Apenas {product.inventory} peças disponíveis em ateliê</span>
            </div>
          </div>

          {/* Freight Simulator */}
          <div className="pt-6 border-t border-white/5 space-y-3">
            <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold block">Simular Seguro e Envio</span>
            <form onSubmit={simulateShipping} className="flex gap-2">
              <input
                type="text"
                maxLength={8}
                placeholder="Insira seu CEP (ex: 22021001)"
                value={postalInput}
                onChange={(e) => setPostalInput(e.target.value.replace(/\D/g, ''))}
                className="flex-1 bg-white/[0.02] border border-white/10 text-white text-xs px-3 py-2 focus:outline-none focus:border-gold-premium/40"
              />
              <button
                type="submit"
                className="px-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white text-xs font-semibold uppercase tracking-wider transition-all"
              >
                Calcular
              </button>
            </form>
            {shippingResult && (
              <p className="text-gold-premium text-[11px] font-medium tracking-wide">{shippingResult}</p>
            )}
          </div>

        </div>

      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="py-20 border-b border-white/5">
          <div className="flex flex-col items-center text-center space-y-3 mb-16">
            <span className="text-[10px] text-gold-premium uppercase tracking-[0.3em] font-semibold">Geminadas por Estilo</span>
            <h2 className="font-luxury-title text-2xl sm:text-4xl text-white">Joias Recomendadas</h2>
            <div className="w-12 h-0.5 bg-gold-premium/40 mt-1" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map((p) => (
              <div
                key={p.id}
                className="glass-panel glass-panel-hover p-4 group relative flex flex-col justify-between h-[450px] transition-all duration-500"
              >
                <span className="absolute top-6 left-6 text-[8px] uppercase tracking-widest text-gold-premium bg-gold-premium/5 border border-gold-premium/20 px-2 py-0.5 font-semibold">
                  Certificado GIA
                </span>
                
                <div className="relative w-full h-[240px] bg-zinc-950 overflow-hidden mt-6 mb-4 flex items-center justify-center">
                  <Link href={`/product/${p.slug}`} className="w-full h-full block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.imageUrls[0]}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-85 group-hover:opacity-100"
                    />
                  </Link>
                </div>

                <div className="space-y-2">
                  <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-medium">
                    {p.categoryName} • {p.material}
                  </span>
                  
                  <h3 className="text-white text-xs font-semibold tracking-wide group-hover:text-gold-premium transition-colors duration-300 truncate">
                    <Link href={`/product/${p.slug}`}>{p.name}</Link>
                  </h3>

                  <div className="flex justify-between items-center pt-2">
                    <span className="text-gold-premium text-sm font-semibold">
                      {formattedBRL(p.price)}
                    </span>
                    <Link href={`/product/${p.slug}`} className="text-[9px] font-bold uppercase tracking-widest text-white hover:text-gold-premium transition-colors py-1.5 px-3 border border-white/10 hover:border-gold-premium/40">
                      Inspecionar
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Customer Reviews Section */}
      <section className="py-20 space-y-12">
        <div className="flex flex-col items-center text-center space-y-3">
          <span className="text-[10px] text-gold-premium uppercase tracking-[0.3em] font-semibold">Depoimentos Reais</span>
          <h2 className="font-luxury-title text-2xl sm:text-4xl text-white">Opiniões de Colecionadores</h2>
          <div className="w-12 h-0.5 bg-gold-premium/40 mt-1" />
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {product.reviews.map((r) => (
            <div key={r.id} className="p-6 bg-white/[0.01] border border-white/5 space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-white text-sm font-medium tracking-wide">{r.userName}</h4>
                  <span className="text-zinc-500 text-[10px]">{new Date(r.createdAt).toLocaleDateString('pt-BR')}</span>
                </div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-gold-premium text-gold-premium" />
                  ))}
                </div>
              </div>
              <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed italic">
                "{r.comment}"
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
