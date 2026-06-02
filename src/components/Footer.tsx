'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowRight, ShieldCheck, Gem, Award, Truck } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#030303] border-t border-white/5 relative z-10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Editorial Value Badges */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-16 border-b border-white/5">
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-full border border-gold-premium/20 flex items-center justify-center text-gold-premium group-hover:border-gold-premium/50 transition-colors">
              <Gem className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white text-xs uppercase tracking-widest font-semibold">Gemas Certificadas</h4>
              <p className="text-zinc-500 text-xs mt-1">Garantia GIA e rastreabilidade ética.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-full border border-gold-premium/20 flex items-center justify-center text-gold-premium group-hover:border-gold-premium/50 transition-colors">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white text-xs uppercase tracking-widest font-semibold">Garantia Vitalícia</h4>
              <p className="text-zinc-500 text-xs mt-1">Manutenção e polimento eternos.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-full border border-gold-premium/20 flex items-center justify-center text-gold-premium group-hover:border-gold-premium/50 transition-colors">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white text-xs uppercase tracking-widest font-semibold">Frete Blindado Grátis</h4>
              <p className="text-zinc-500 text-xs mt-1">Envio prioritário com seguro total.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-full border border-gold-premium/20 flex items-center justify-center text-gold-premium group-hover:border-gold-premium/50 transition-colors">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white text-xs uppercase tracking-widest font-semibold">Embalagem de Prestígio</h4>
              <p className="text-zinc-500 text-xs mt-1">Estojos em couro nobre e veludo.</p>
            </div>
          </div>
        </div>

        {/* Footer Links & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16">
          
          {/* Brand Story Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="group inline-block">
              <span className="font-luxury-title text-2xl text-white tracking-[0.25em] transition-all group-hover:text-gold-premium">
                UP GOLDEN
              </span>
              <span className="block text-[8px] text-gold-premium uppercase tracking-[0.4em] -mt-1 font-semibold">
                HAUTE JOAILLERIE
              </span>
            </Link>
            <p className="text-zinc-400 text-xs leading-relaxed max-w-sm">
              Criamos joias de luxo eternas inspiradas no brilho celestial e no artesanato tradicional da alta joalheria internacional. Elegância atemporal traduzida em metais nobres e gemas extraordinárias.
            </p>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h5 className="text-white text-[10px] uppercase tracking-[0.2em] font-bold">Coleções</h5>
              <ul className="space-y-2.5 text-zinc-400 text-xs">
                <li><Link href="/catalog?category=aneis" className="hover:text-gold-premium transition-colors">Anéis Solitários</Link></li>
                <li><Link href="/catalog?category=colares" className="hover:text-gold-premium transition-colors">Colares de Luxo</Link></li>
                <li><Link href="/catalog?category=pulseiras" className="hover:text-gold-premium transition-colors">Pulseiras Riviera</Link></li>
                <li><Link href="/catalog?category=relogios" className="hover:text-gold-premium transition-colors">Relojoaria Suíça</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h5 className="text-white text-[10px] uppercase tracking-[0.2em] font-bold">Atendimento</h5>
              <ul className="space-y-2.5 text-zinc-400 text-xs">
                <li><Link href="#" className="hover:text-gold-premium transition-colors">Agendar Visita</Link></li>
                <li><Link href="#" className="hover:text-gold-premium transition-colors">Guia de Tamanhos</Link></li>
                <li><Link href="#" className="hover:text-gold-premium transition-colors">Garantia & Cuidados</Link></li>
                <li><Link href="#" className="hover:text-gold-premium transition-colors">Envios & Retornos</Link></li>
              </ul>
            </div>
          </div>

          {/* Newsletter Box */}
          <div className="lg:col-span-4 space-y-4">
            <h5 className="text-white text-[10px] uppercase tracking-[0.2em] font-bold">Clube de Prestígio</h5>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Inscreva-se para receber convites exclusivos de lançamentos, coleções privadas e eventos VIP de joalheria.
            </p>
            
            {subscribed ? (
              <div className="bg-gold-premium/5 border border-gold-premium/20 p-4 text-center">
                <span className="text-gold-premium text-xs font-medium tracking-wide">Seu e-mail foi cadastrado com sucesso. Seja bem-vindo(a).</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex border-b border-white/20 focus-within:border-gold-premium transition-all py-1.5">
                <input
                  type="email"
                  placeholder="Seu endereço de e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent flex-1 text-white placeholder-zinc-500 text-xs focus:outline-none tracking-wide"
                  required
                />
                <button
                  type="submit"
                  className="text-zinc-400 hover:text-gold-premium transition-colors p-1"
                  aria-label="Inscrever-se"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Footer Bottom copyright */}
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[10px] text-zinc-500 tracking-wider">
            &copy; 2026 UP GOLDEN. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-[10px] text-zinc-500 tracking-wider">
            <Link href="#" className="hover:text-white transition-colors">Políticas de Privacidade</Link>
            <Link href="#" className="hover:text-white transition-colors">Termos & Condições</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
