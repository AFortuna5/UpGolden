'use client';

import React from 'react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { ShoppingBag, Heart, User, ShieldAlert, LogOut } from 'lucide-react';
import { useCart } from '@/store/useCart';

export default function Header() {
  const { data: session } = useSession();
  const { cart, wishlist, setCartOpen } = useCart();
  
  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  return (
    <header className="sticky top-0 left-0 w-full z-40 glass-panel border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Left - Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] font-medium uppercase tracking-widest text-zinc-400">
          <Link href="/catalog" className="hover:text-gold-premium transition-colors duration-300">
            Catálogo
          </Link>
          <Link href="/catalog?category=aneis" className="hover:text-gold-premium transition-colors duration-300">
            Anéis
          </Link>
          <Link href="/catalog?category=colares" className="hover:text-gold-premium transition-colors duration-300">
            Colares
          </Link>
          <Link href="/catalog?category=relogios" className="hover:text-gold-premium transition-colors duration-300">
            Alta Relojoaria
          </Link>
        </nav>

        {/* Center - Brand Logo */}
        <div className="text-center">
          <Link href="/" className="group flex flex-col items-center">
            <span className="font-luxury-title text-2xl md:text-3xl text-white tracking-[0.25em] transition-all group-hover:text-gold-premium">
              UP GOLDEN
            </span>
            <span className="text-[8px] text-gold-premium uppercase tracking-[0.4em] -mt-1 font-semibold opacity-80 group-hover:opacity-100 transition-opacity">
              HAUTE JOAILLERIE
            </span>
          </Link>
        </div>

        {/* Right - Utilities */}
        <div className="flex items-center gap-6">
          
          {/* Admin panel shortcut */}
          {session?.user && (session.user as any).role === 'ADMIN' && (
            <Link
              href="/admin"
              title="Painel Administrativo"
              className="text-gold-premium hover:text-white transition-colors duration-300 p-2 flex items-center gap-1.5"
            >
              <ShieldAlert className="w-4 h-4" />
              <span className="hidden sm:inline text-[9px] uppercase tracking-widest font-semibold">Painel</span>
            </Link>
          )}

          {/* User Profile / Access */}
          {session ? (
            <div className="flex items-center gap-3">
              <span className="hidden lg:inline text-[10px] text-zinc-400 tracking-wide">
                Olá, <strong className="text-white font-medium">{(session.user?.name || '').split(' ')[0]}</strong>
              </span>
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                title="Sair da Conta"
                className="text-zinc-400 hover:text-red-400 transition-colors p-2 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              title="Acessar Conta"
              className="text-zinc-400 hover:text-gold-premium transition-colors duration-300 p-2"
            >
              <User className="w-4 h-4" />
            </Link>
          )}

          {/* Wishlist Link */}
          <Link
            href="/catalog?wishlist=true"
            title="Sua Lista de Desejos"
            className="relative text-zinc-400 hover:text-gold-premium transition-colors duration-300 p-2"
          >
            <Heart className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-gold-premium text-black font-semibold text-[8px] rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart Trigger Button */}
          <button
            onClick={() => setCartOpen(true)}
            title="Ver Sacola"
            className="relative text-zinc-400 hover:text-gold-premium transition-colors duration-300 p-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartItemsCount > 0 && (
              <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-gold-premium text-black font-semibold text-[8px] rounded-full flex items-center justify-center">
                {cartItemsCount}
              </span>
            )}
          </button>

        </div>

      </div>
    </header>
  );
}
