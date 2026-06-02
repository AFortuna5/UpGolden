'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Star, ArrowUpRight, ShieldCheck, Gem, Compass, Award } from 'lucide-react';
import Link from 'next/link';
import GoldParticles from './GoldParticles';
import { useCart } from '@/store/useCart';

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
}

interface HomeClientProps {
  products: Product[];
}

export default function HomeClient({ products }: HomeClientProps) {
  const { addToCart } = useCart();
  const storyRef = useRef<HTMLDivElement>(null);

  // Parallax Scroll for Storytelling
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start end', 'end start'],
  });

  const storyBgY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);
  const storyTextY = useTransform(scrollYProgress, [0, 1], ['50px', '-50px']);

  const formattedBRL = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(val);
  };

  const handleInstantAdd = (p: Product) => {
    addToCart({
      id: p.id,
      name: p.name,
      slug: p.slug,
      price: p.price,
      imageUrl: p.imageUrls[0],
      sku: p.sku,
      inventory: p.inventory
    }, 1);
  };

  return (
    <div className="relative w-full overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center bg-black overflow-hidden select-none">
        {/* Background Zoom Image / Mock Video */}
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1800&auto=format&fit=crop"
            alt="Colar Égide de Diamantes Close"
            className="w-full h-full object-cover opacity-35 scale-105 animate-[pulse_10s_ease-in-out_infinite]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-black/80" />
          <div className="absolute inset-0 bg-radial from-transparent via-black/40 to-dark-bg/90" />
        </div>

        {/* Ambient Floating Dust */}
        <GoldParticles />

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-8 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <span className="text-[10px] md:text-xs text-gold-premium tracking-[0.5em] font-semibold uppercase block">
              Coleção Imperial Égide
            </span>
            <h1 className="font-luxury-title text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-light leading-[1.1] tracking-wide">
              Elegância eterna <br />
              <span className="text-shimmer-gold font-normal">esculpida em ouro.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.5, duration: 1.2 }}
            className="text-zinc-400 text-xs sm:text-sm md:text-base max-w-xl font-light leading-relaxed tracking-wide"
          >
            Uma curadoria impecável de solitários extraordinários, diamantes com certificação internacional GIA e metais nobres forjados com a maestria da alta joalheria.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="pt-4"
          >
            <Link
              href="/catalog"
              className="group inline-flex items-center gap-3 bg-transparent border border-gold-premium/40 hover:border-gold-premium text-white px-8 py-4 text-xs font-semibold uppercase tracking-widest transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explorar Coleção <ArrowRight className="w-4 h-4 text-gold-premium group-hover:translate-x-1.5 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gold-premium/5 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 opacity-60">
          <span className="text-[8px] uppercase tracking-[0.3em] text-zinc-500 font-semibold">Descubra mais</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-gold-premium/80 rounded-full"
          />
        </div>
      </section>

      {/* 2. PREMIUM COLLECTIONS SECTIONS */}
      <section className="py-32 px-6 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <span className="text-[10px] text-gold-premium uppercase tracking-[0.3em] font-bold">Curadoria Exclusiva</span>
            <h2 className="font-luxury-title text-3xl sm:text-5xl text-white">Coleções de Prestígio</h2>
          </div>
          <Link href="/catalog" className="text-xs uppercase tracking-widest text-zinc-400 hover:text-gold-premium transition-colors flex items-center gap-2 group">
            Ver catálogo completo <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Aura Imperial',
              desc: 'Anéis solitários adornados com brilhantes puros lapidação GIA.',
              img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop',
              link: '/catalog?category=aneis'
            },
            {
              title: 'Égide Celeste',
              desc: 'Gargantilhas e colares majestosos cravejados em platina e ouro branco.',
              img: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop',
              link: '/catalog?category=colares'
            },
            {
              title: 'Alta Horologia',
              desc: 'Cronógrafos icônicos suíços em ouro 18k e cristal de safira.',
              img: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=800&auto=format&fit=crop',
              link: '/catalog?category=relogios'
            }
          ].map((col, idx) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="group relative h-[500px] overflow-hidden border border-white/5 bg-zinc-950/40"
            >
              {/* Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={col.img}
                alt={col.title}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-85 group-hover:scale-105 transition-all duration-700"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              {/* Content Card */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end space-y-4">
                <span className="text-[9px] uppercase tracking-widest text-gold-premium font-semibold">Exclusivo</span>
                <h3 className="font-luxury-title text-2xl text-white font-medium">{col.title}</h3>
                <p className="text-zinc-400 text-xs leading-relaxed font-light">{col.desc}</p>
                <div className="pt-2">
                  <Link href={col.link} className="inline-flex items-center gap-2 text-white hover:text-gold-premium text-[10px] uppercase tracking-widest font-bold transition-colors">
                    Adentrar Coleção <ArrowUpRight className="w-3.5 h-3.5 text-gold-premium" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. BEST SELLERS SECTION */}
      <section className="py-24 bg-[#080808]/50 border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center space-y-4 mb-20">
            <span className="text-[10px] text-gold-premium uppercase tracking-[0.4em] font-bold">Os mais desejados</span>
            <h2 className="font-luxury-title text-3xl sm:text-5xl text-white">Obras-Primas UP GOLDEN</h2>
            <div className="w-12 h-0.5 bg-gold-premium/40 mt-2" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="glass-panel glass-panel-hover p-4 group relative flex flex-col justify-between h-[520px] transition-all duration-500"
              >
                {/* Wishlist Trigger */}
                <span className="absolute top-6 left-6 text-[8px] uppercase tracking-widest text-gold-premium bg-gold-premium/10 border border-gold-premium/20 px-2 py-0.5 font-semibold">
                  Certificado GIA
                </span>
                
                {/* Media Container */}
                <div className="relative w-full h-[280px] bg-zinc-950 overflow-hidden mt-6 mb-4 flex items-center justify-center">
                  <Link href={`/product/${product.slug}`} className="w-full h-full block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.imageUrls[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                    />
                  </Link>
                </div>

                {/* Info Container */}
                <div className="space-y-3">
                  <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-medium">
                    {product.categoryName} • {product.material}
                  </span>
                  
                  <h3 className="text-white text-sm font-medium tracking-wide group-hover:text-gold-premium transition-colors duration-300">
                    <Link href={`/product/${product.slug}`}>{product.name}</Link>
                  </h3>
                  
                  <div className="flex items-center gap-1.5 text-zinc-400 text-xs">
                    <Star className="w-3.5 h-3.5 fill-gold-premium text-gold-premium" />
                    <span className="font-semibold text-white">{product.rating.toFixed(1)}</span>
                    <span className="text-[10px] text-zinc-500">(1 comentário)</span>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <span className="text-gold-premium text-base font-semibold">
                      {formattedBRL(product.price)}
                    </span>
                    <button
                      onClick={() => handleInstantAdd(product)}
                      className="text-[9px] font-bold uppercase tracking-widest text-white hover:text-gold-premium transition-colors py-2 px-3 border border-white/10 hover:border-gold-premium/40 bg-white/[0.01]"
                    >
                      Adicionar à Sacola
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. STORYTELLING SEGMENT */}
      <section
        ref={storyRef}
        className="relative h-[650px] w-full flex items-center justify-center overflow-hidden z-10"
      >
        <motion.div
          style={{ y: storyBgY }}
          className="absolute inset-0 z-0 scale-110"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1800&auto=format&fit=crop"
            alt="Our Crafts"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-transparent to-dark-bg" />
        </motion.div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-8">
          <motion.div style={{ y: storyTextY }} className="space-y-6">
            <span className="text-gold-premium uppercase tracking-[0.45em] text-[10px] font-bold block">Artesanato e Legado</span>
            <h2 className="font-luxury-title text-3xl sm:text-5xl md:text-6xl text-white font-light leading-snug">
              A Arte da Joalheria Cinematográfica
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm md:text-base font-light leading-relaxed max-w-2xl mx-auto">
              Cada peça na UP GOLDEN é moldada manualmente por mestres ourives. Nosso compromisso com a pureza e a beleza intocada reside na escolha seletiva das gemas mais raras do mundo, acompanhadas por certificados de autenticidade vitalícios que atestam sua linhagem nobre.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-8 text-[11px] font-semibold text-zinc-300 uppercase tracking-widest">
              <span className="flex items-center gap-2"><Award className="w-4 h-4 text-gold-premium" /> Ouro Certificado 18K</span>
              <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-gold-premium" /> Garantia Vitalícia</span>
              <span className="flex items-center gap-2"><Compass className="w-4 h-4 text-gold-premium" /> Envio Assegurado</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. NEWSLETTER INVITATION SECTION */}
      <section className="py-24 border-t border-white/5 relative z-10 bg-gradient-to-b from-transparent to-[#020202]">
        <div className="max-w-3xl mx-auto px-6 text-center space-y-6">
          <Gem className="w-8 h-8 text-gold-premium mx-auto opacity-75" />
          <h3 className="font-luxury-title text-2xl sm:text-4xl text-white">Privilégios da Realeza</h3>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-lg mx-auto font-light leading-relaxed">
            Tenha acesso prioritário a novas aquisições de brilhantes, convites para exposições exclusivas e consultorias com designers particulares.
          </p>
          <div className="pt-2">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 text-gold-premium hover:text-white text-xs font-bold uppercase tracking-widest transition-colors duration-300"
            >
              Explorar Catálogo de Relíquias <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      
    </div>
  );
}
