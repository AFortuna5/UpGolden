'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, Gift } from 'lucide-react';
import { useCart } from '@/store/useCart';
import Link from 'next/link';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    coupon,
    applyCoupon,
    removeCoupon,
    getCartTotal,
    getDiscountAmount,
    getFinalTotal,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState(false);
  const [couponSuccess, setCouponSuccess] = useState(false);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(false);
    setCouponSuccess(false);
    if (!couponInput) return;
    
    const success = applyCoupon(couponInput);
    if (success) {
      setCouponSuccess(true);
      setCouponInput('');
    } else {
      setCouponError(true);
    }
  };

  const formattedBRL = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(val);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-[#000] z-50 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[480px] bg-dark-surface/95 border-l border-gold-premium/10 z-50 flex flex-col backdrop-blur-md shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-gold-premium" />
                <h2 className="font-luxury-title text-xl text-white tracking-widest uppercase">Sacola de Joias</h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 hover:bg-white/5 rounded-full text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full border border-gold-premium/20 flex items-center justify-center text-gold-premium/60">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-luxury-title text-lg text-white mb-1">Sua sacola está vazia</h3>
                    <p className="text-zinc-400 text-sm max-w-xs">Explore nossas coleções cinematográficas e encontre sua joia ideal.</p>
                  </div>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="mt-4 px-6 py-2.5 border border-gold-premium text-gold-premium hover:bg-gold-premium hover:text-black transition-all text-xs font-semibold uppercase tracking-wider rounded-none"
                  >
                    Ver Catálogo
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 bg-white/[0.02] border border-white/5 hover:border-gold-premium/20 transition-all rounded-none group">
                    <div className="relative w-20 h-20 bg-zinc-900 overflow-hidden border border-white/5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="text-white text-sm font-medium tracking-wide line-clamp-1">{item.name}</h4>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-zinc-500 hover:text-red-500 transition-colors p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-zinc-400 text-xs mt-0.5">SKU: {item.sku}</p>
                      </div>

                      <div className="flex justify-between items-center mt-2">
                        {/* Quantity selectors */}
                        <div className="flex items-center border border-white/10 bg-black/40">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 px-2 text-zinc-400 hover:text-white transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs text-white px-2 min-w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 px-2 text-zinc-400 hover:text-white transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        {/* Price */}
                        <span className="text-gold-premium font-medium text-sm">
                          {formattedBRL(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bottom Summary Section */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/5 bg-black/40 space-y-4">
                {/* Coupon input */}
                {!coupon ? (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="CÓDIGO DE CUPOM (ex: GOLDEN10)"
                      value={couponInput}
                      onChange={(e) => {
                        setCouponInput(e.target.value);
                        setCouponError(false);
                      }}
                      className="flex-1 bg-white/[0.02] border border-white/10 rounded-none text-white text-xs px-3 py-2 uppercase tracking-wider focus:outline-none focus:border-gold-premium/40"
                    />
                    <button
                      type="submit"
                      className="px-4 bg-white/5 hover:bg-gold-premium hover:text-black border border-white/10 hover:border-gold-premium text-white text-xs font-semibold uppercase tracking-wider transition-all"
                    >
                      Aplicar
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center justify-between bg-gold-premium/5 border border-gold-premium/20 p-2 px-3">
                    <div className="flex items-center gap-2">
                      <Gift className="w-4 h-4 text-gold-premium" />
                      <span className="text-xs text-white font-medium">
                        Cupom <strong>{coupon.code}</strong> ativo ({coupon.discountType === 'PERCENTAGE' ? `${coupon.discountValue}% OFF` : `${formattedBRL(coupon.discountValue)} OFF`})
                      </span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-xs text-zinc-400 hover:text-red-400 transition-colors uppercase font-medium tracking-wide"
                    >
                      Remover
                    </button>
                  </div>
                )}
                {couponError && (
                  <p className="text-red-400 text-xs">Cupom inválido ou expirado.</p>
                )}
                {couponSuccess && (
                  <p className="text-gold-premium text-xs">Cupom aplicado com sucesso!</p>
                )}

                {/* Pricing Summary details */}
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-zinc-400 text-xs">
                    <span>Subtotal</span>
                    <span>{formattedBRL(getCartTotal())}</span>
                  </div>
                  {coupon && (
                    <div className="flex justify-between text-gold-premium text-xs">
                      <span>Desconto</span>
                      <span>-{formattedBRL(getDiscountAmount())}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-400 text-xs">
                    <span>Frete Exclusivo</span>
                    <span className="text-gold-premium font-medium uppercase tracking-widest text-[10px]">Grátis Segurado</span>
                  </div>
                  <div className="border-t border-white/5 pt-2 flex justify-between text-white font-medium text-sm">
                    <span className="uppercase tracking-widest text-xs">Total Estimado</span>
                    <span className="text-gold-premium text-base font-semibold">{formattedBRL(getFinalTotal())}</span>
                  </div>
                </div>

                {/* Checkout CTA */}
                <Link
                  href="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="block w-full py-4 text-center bg-gold-premium hover:bg-gold-premium/90 text-black font-semibold text-xs uppercase tracking-widest transition-all rounded-none relative overflow-hidden group shadow-lg shadow-gold-premium/10 border-sweep"
                >
                  <span className="relative z-10">Iniciar Checkout Seguro</span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </Link>
                
                <p className="text-center text-zinc-500 text-[10px] tracking-wide">
                  Envio seguro com seguro total e certificado de autenticidade incluso.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
