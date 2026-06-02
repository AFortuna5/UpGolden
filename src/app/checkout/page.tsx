'use client';

import React, { useState } from 'react';
import { useCart } from '@/store/useCart';
import { CheckCircle2, ChevronRight, Lock, Gift, FileText, ArrowLeft, ArrowRight, Loader2, Sparkles, Truck, Award } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function CheckoutPage() {
  const {
    cart,
    coupon,
    getCartTotal,
    getDiscountAmount,
    getFinalTotal,
    clearCart
  } = useCart();

  const [step, setStep] = useState(1); // 1 = Address/Details, 2 = Payment details, 3 = Success
  const [loading, setLoading] = useState(false);
  const [orderId] = useState(() => `ORD-${Math.floor(100000 + Math.random() * 900000)}`);

  // Shipping & Contact form states
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [postal, setPostal] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');

  // Payment form states
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVC, setCardCVC] = useState('');

  // Form error verification
  const [errorMsg, setErrorMsg] = useState('');

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !postal || !street || !city || !state) {
      setErrorMsg('Por favor, preencha todos os campos obrigatórios.');
      return;
    }
    setErrorMsg('');
    setStep(2);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardNumber || !cardExpiry || !cardCVC) {
      setErrorMsg('Por favor, preencha as informações do cartão.');
      return;
    }
    setErrorMsg('');
    setLoading(true);

    // Simulate payment transaction
    setTimeout(() => {
      setLoading(false);
      setStep(3);
    }, 3000);
  };

  const handleFinish = () => {
    clearCart();
  };

  const formattedBRL = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(val);
  };

  // If cart is empty and we are not in success step, redirect or show message
  if (cart.length === 0 && step !== 3) {
    return (
      <div className="py-24 text-center max-w-md mx-auto px-6 space-y-6">
        <div className="w-16 h-16 rounded-full border border-gold-premium/20 flex items-center justify-center text-gold-premium/60 mx-auto">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="font-luxury-title text-2xl text-white uppercase tracking-widest">Acesso Restrito</h2>
        <p className="text-zinc-500 text-xs leading-relaxed">
          Sua sacola de compras está vazia. Adicione joias de alta qualidade ao catálogo para iniciar o checkout.
        </p>
        <Link href="/catalog" className="inline-block px-6 py-2.5 bg-gold-premium text-black font-semibold text-xs uppercase tracking-wider">
          Ver Catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="py-12 max-w-7xl mx-auto px-6 relative z-10 flex-1 flex flex-col justify-center">
      
      {/* Step Indicator top banner */}
      {step < 3 && (
        <div className="flex justify-center items-center gap-4 mb-12">
          <span className={`text-[10px] uppercase tracking-widest font-semibold ${step === 1 ? 'text-gold-premium' : 'text-zinc-500'}`}>
            1. Envio & Identificação
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <span className={`text-[10px] uppercase tracking-widest font-semibold ${step === 2 ? 'text-gold-premium' : 'text-zinc-500'}`}>
            2. Pagamento Blindado
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Dynamic forms / Success screen */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: Address and Info */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                className="glass-panel p-6 sm:p-8 space-y-6"
              >
                <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                  <Lock className="w-4 h-4 text-gold-premium" />
                  <h2 className="font-luxury-title text-xl text-white uppercase tracking-wider">Dados de Envio Assegurado</h2>
                </div>

                {errorMsg && <p className="text-red-400 text-xs">{errorMsg}</p>}

                <form onSubmit={handleStep1Submit} className="space-y-6">
                  {/* Contact section */}
                  <div className="space-y-4">
                    <h3 className="text-zinc-400 text-[10px] uppercase tracking-wider font-semibold">1. Informações de Contato</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] text-zinc-500 uppercase block mb-1">Nome Completo</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 text-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-gold-premium/40"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-zinc-500 uppercase block mb-1">Endereço de E-mail</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 text-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-gold-premium/40"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] text-zinc-500 uppercase block mb-1">Telefone / WhatsApp</label>
                      <input
                        type="tel"
                        required
                        placeholder="(11) 99999-9999"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full sm:w-1/2 bg-white/[0.02] border border-white/10 text-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-gold-premium/40"
                      />
                    </div>
                  </div>

                  {/* Shipping address details */}
                  <div className="space-y-4 pt-4 border-t border-white/5">
                    <h3 className="text-zinc-400 text-[10px] uppercase tracking-wider font-semibold">2. Destino da Entrega</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="text-[10px] text-zinc-500 uppercase block mb-1">CEP</label>
                        <input
                          type="text"
                          maxLength={8}
                          required
                          value={postal}
                          onChange={(e) => setPostal(e.target.value.replace(/\D/g, ''))}
                          className="w-full bg-white/[0.02] border border-white/10 text-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-gold-premium/40"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="text-[10px] text-zinc-500 uppercase block mb-1">Logradouro / Número / Apto</label>
                        <input
                          type="text"
                          required
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 text-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-gold-premium/40"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] text-zinc-500 uppercase block mb-1">Cidade</label>
                        <input
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 text-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-gold-premium/40"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-zinc-500 uppercase block mb-1">Estado</label>
                        <input
                          type="text"
                          required
                          placeholder="Ex: SP"
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 text-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-gold-premium/40"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="pt-6 border-t border-white/5 flex justify-between items-center">
                    <Link href="/catalog" className="text-zinc-500 hover:text-white transition-colors text-xs font-semibold uppercase tracking-widest flex items-center gap-2">
                      <ArrowLeft className="w-3.5 h-3.5" /> Retornar
                    </Link>
                    <button
                      type="submit"
                      className="px-6 py-3 bg-white/5 border border-white/10 hover:border-gold-premium hover:text-black hover:bg-gold-premium text-white text-xs font-semibold uppercase tracking-widest transition-all"
                    >
                      Continuar <ArrowRight className="w-3.5 h-3.5 inline ml-1.5" />
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* STEP 2: Payment forms (Stripe Mock) */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                className="glass-panel p-6 sm:p-8 space-y-6"
              >
                <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                  <Lock className="w-4 h-4 text-gold-premium" />
                  <h2 className="font-luxury-title text-xl text-white uppercase tracking-wider">Gateway de Pagamento Seguro</h2>
                </div>

                {errorMsg && <p className="text-red-400 text-xs">{errorMsg}</p>}

                {loading ? (
                  <div className="py-16 text-center space-y-4 flex flex-col items-center">
                    <Loader2 className="w-10 h-10 text-gold-premium animate-spin" />
                    <span className="text-zinc-400 text-xs uppercase tracking-widest block font-medium">Comunicando com Stripe Gateway...</span>
                    <p className="text-[10px] text-zinc-500 max-w-xs">Aguarde enquanto processamos a autenticação do seu cartão e criamos seu seguro exclusivo de transporte.</p>
                  </div>
                ) : (
                  <form onSubmit={handlePaymentSubmit} className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">
                        <span>Cartão de Crédito</span>
                        <span className="text-gold-premium">Stripe Test Mode</span>
                      </div>
                      
                      <div className="bg-black/50 p-4 border border-white/5 space-y-4">
                        <div>
                          <label className="text-[10px] text-zinc-500 uppercase block mb-1">Número do Cartão</label>
                          <input
                            type="text"
                            required
                            placeholder="4242 4242 4242 4242"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').substring(0, 16))}
                            className="w-full bg-white/[0.02] border border-white/10 text-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-gold-premium/40"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-[10px] text-zinc-500 uppercase block mb-1">Data de Expiração</label>
                            <input
                              type="text"
                              required
                              placeholder="MM/AA"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value.substring(0, 5))}
                              className="w-full bg-white/[0.02] border border-white/10 text-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-gold-premium/40"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-zinc-500 uppercase block mb-1">CVC / Código</label>
                            <input
                              type="password"
                              required
                              placeholder="123"
                              maxLength={3}
                              value={cardCVC}
                              onChange={(e) => setCardCVC(e.target.value.replace(/\D/g, ''))}
                              className="w-full bg-white/[0.02] border border-white/10 text-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-gold-premium/40"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/5 flex justify-between items-center">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-zinc-500 hover:text-white transition-colors text-xs font-semibold uppercase tracking-widest flex items-center gap-2 cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" /> Informações
                      </button>
                      
                      <button
                        type="submit"
                        className="px-8 py-4 bg-gold-premium text-black font-semibold text-xs uppercase tracking-widest transition-all hover:bg-gold-premium/90 shadow-lg shadow-gold-premium/10"
                      >
                        Finalizar e Pagar {formattedBRL(getFinalTotal())}
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            )}

            {/* STEP 3: Order Success & Digital Certificates */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel p-8 text-center space-y-8 relative overflow-hidden"
              >
                {/* Visual sparkles */}
                <div className="absolute top-4 left-4 text-gold-premium/20 animate-pulse"><Sparkles className="w-8 h-8" /></div>
                <div className="absolute bottom-4 right-4 text-gold-premium/20 animate-pulse"><Sparkles className="w-8 h-8" /></div>

                <div className="space-y-4">
                  <CheckCircle2 className="w-16 h-16 text-gold-premium mx-auto" />
                  <span className="text-[10px] text-gold-premium uppercase tracking-[0.4em] font-semibold block">Pedido Confirmado</span>
                  <h2 className="font-luxury-title text-3xl sm:text-4xl text-white">Transação Consumada</h2>
                  <p className="text-zinc-400 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-light">
                    Parabéns, <strong>{name}</strong>. Sua transação foi concluída de forma segura. Um portador blindado transportará suas joias com seguro completo no trajeto.
                  </p>
                </div>

                {/* Receipt Details Box */}
                <div className="bg-black/50 border border-white/5 p-6 max-w-xl mx-auto space-y-4 text-left">
                  <div className="flex justify-between items-center text-[10px] text-zinc-500 uppercase tracking-wider pb-3 border-b border-white/5">
                    <span>Código: {orderId}</span>
                    <span>Status: <strong className="text-emerald-400">Pago / Seguro Ativo</strong></span>
                  </div>
                  
                  <div className="space-y-2 text-xs">
                    <span className="text-[10px] text-zinc-500 uppercase block tracking-wider">Endereço de Entrega:</span>
                    <p className="text-zinc-300">
                      {street}, {city} - {state}, CEP {postal}
                    </p>
                  </div>
                  
                  <div className="pt-3 border-t border-white/5 flex justify-between text-xs text-white">
                    <span>Valor Liquidado:</span>
                    <strong className="text-gold-premium font-semibold">{formattedBRL(getFinalTotal())}</strong>
                  </div>
                </div>

                {/* Digital Certificate Section */}
                <div className="border border-gold-premium/20 bg-gold-premium/4 p-6 max-w-xl mx-auto text-left space-y-4">
                  <div className="flex items-center gap-3 text-gold-premium">
                    <FileText className="w-5 h-5" />
                    <h3 className="font-luxury-title text-base uppercase tracking-widest">Certificado Digital GIA de Autenticidade</h3>
                  </div>
                  <p className="text-zinc-400 text-xs font-light leading-relaxed">
                    Seu certificado de procedência das gemas e garantia vitalícia está associado a este pedido. Você receberá a cópia física em couro nobre junto com as joias.
                  </p>
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 border border-gold-premium/40 hover:border-gold-premium text-gold-premium hover:bg-gold-premium hover:text-black py-2.5 px-4 text-[10px] uppercase font-semibold tracking-wider transition-all"
                  >
                    Imprimir Recibo e Certificado
                  </button>
                </div>

                <div className="pt-6">
                  <Link
                    href="/"
                    onClick={handleFinish}
                    className="px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                  >
                    Retornar à Loja
                  </Link>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Right Side: Order summary details */}
        {step < 3 && (
          <aside className="lg:col-span-4 glass-panel p-6 space-y-6">
            <h3 className="text-white text-xs uppercase tracking-widest font-bold pb-3 border-b border-white/5">Resumo da Aquisição</h3>
            
            {/* items bought */}
            <div className="space-y-4 max-h-72 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3 text-xs">
                  <div className="relative w-12 h-12 bg-zinc-900 border border-white/5 overflow-hidden flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white truncate font-medium">{item.name}</h4>
                    <span className="text-zinc-500 text-[10px] block">Quantidade: {item.quantity} x {formattedBRL(item.price)}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* billing totals */}
            <div className="space-y-3 pt-4 border-t border-white/5">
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
                <span>Envio blindado</span>
                <span className="text-gold-premium uppercase tracking-widest text-[9px] font-semibold">Grátis</span>
              </div>
              <div className="border-t border-white/5 pt-3 flex justify-between text-white font-medium text-sm">
                <span className="uppercase tracking-widest text-xs">Total do Investimento</span>
                <span className="text-gold-premium text-base font-semibold">{formattedBRL(getFinalTotal())}</span>
              </div>
            </div>

            <div className="bg-white/[0.01] border border-white/5 p-4 space-y-2.5 text-[10px] text-zinc-500">
              <div className="flex items-center gap-2"><Truck className="w-4 h-4 text-gold-premium" /> Envio Expresso com Rastreio Ativo</div>
              <div className="flex items-center gap-2"><Award className="w-4 h-4 text-gold-premium" /> Garantia de Autenticidade</div>
              <div className="flex items-center gap-2"><Lock className="w-4 h-4 text-gold-premium" /> Conexão HTTPS SSL de Alta Segurança</div>
            </div>
          </aside>
        )}

      </div>

    </div>
  );
}
