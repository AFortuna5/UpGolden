'use client';

import React, { useState, Suspense } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Lock, Mail, ArrowRight, Loader2 } from 'lucide-react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setErrorMsg('Credenciais de acesso incorretas.');
        setLoading(false);
      } else {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch (err) {
      setErrorMsg('Ocorreu um erro no servidor de autenticação.');
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md glass-panel p-8 space-y-6">
      
      {/* Title */}
      <div className="text-center space-y-2">
        <span className="text-[9px] text-gold-premium tracking-[0.4em] font-semibold uppercase block">Membro Exclusivo</span>
        <h1 className="font-luxury-title text-2xl sm:text-3xl text-white uppercase tracking-wider">Acessar Galeria</h1>
        <p className="text-zinc-500 text-xs">Insira suas credenciais para visualizar pedidos e gerenciar coleções.</p>
      </div>

      {errorMsg && (
        <p className="text-red-400 text-xs text-center font-medium bg-red-500/5 border border-red-500/10 py-2.5">
          {errorMsg}
        </p>
      )}

      {/* Credentials Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-[10px] text-zinc-500 uppercase block mb-1">E-mail Registrado</label>
          <div className="relative">
            <input
              type="email"
              required
              placeholder="nome@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/[0.02] border border-white/10 text-white text-xs px-3.5 py-2.5 pl-10 focus:outline-none focus:border-gold-premium/40"
            />
            <Mail className="w-4 h-4 text-zinc-600 absolute left-3 top-3.5" />
          </div>
        </div>

        <div>
          <label className="text-[10px] text-zinc-500 uppercase block mb-1">Senha Secreta</label>
          <div className="relative">
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/[0.02] border border-white/10 text-white text-xs px-3.5 py-2.5 pl-10 focus:outline-none focus:border-gold-premium/40"
            />
            <Lock className="w-4 h-4 text-zinc-600 absolute left-3 top-3.5" />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 bg-gold-premium text-black font-semibold text-xs uppercase tracking-widest transition-all hover:bg-gold-premium/90 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              Acessar Portal <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </form>

      {/* Suggestions badge for ease of review */}
      <div className="pt-4 border-t border-white/5 space-y-3">
        <span className="text-[10px] text-gold-premium font-semibold block uppercase tracking-wide">Acesso de Demonstração</span>
        <div className="grid grid-cols-2 gap-3 text-[10px] text-zinc-400">
          <button
            type="button"
            onClick={() => {
              setEmail('cliente@upgolden.com');
              setPassword('upgolden123');
            }}
            className="p-2 border border-white/5 hover:border-gold-premium/30 bg-white/[0.01] hover:bg-gold-premium/4 hover:text-white transition-all text-left"
          >
            <strong className="block text-zinc-300">Cliente VIP</strong>
            cliente@upgolden.com
          </button>
          <button
            type="button"
            onClick={() => {
              setEmail('admin@upgolden.com');
              setPassword('upgolden123');
            }}
            className="p-2 border border-white/5 hover:border-gold-premium/30 bg-white/[0.01] hover:bg-gold-premium/4 hover:text-white transition-all text-left"
          >
            <strong className="block text-zinc-300">Diretor Admin</strong>
            admin@upgolden.com
          </button>
        </div>
      </div>

    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-20 px-6 relative z-10">
      <Suspense fallback={
        <div className="flex-1 flex items-center justify-center py-16">
          <Loader2 className="w-8 h-8 text-gold-premium animate-spin" />
        </div>
      }>
        <LoginForm />
      </Suspense>
    </div>
  );
}
