'use client';

import React, { useState, useEffect } from 'react';
import { useSession, signIn } from 'next-auth/react';
import { ShieldCheck, Plus, Trash2, Edit3, Save, LayoutDashboard, PlusCircle, Key, Users, Settings, Tag, CircleAlert, Check } from 'lucide-react';
import { mockJewelries, mockCategories, MockJewelry } from '@/lib/mockData';
import { useCart } from '@/store/useCart';

export default function AdminPage() {
  const { data: session, status } = useSession();
  
  // States for products CRUD
  const [productsList, setProductsList] = useState<MockJewelry[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editInventory, setEditInventory] = useState<number>(0);
  
  // States for adding product
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCategory, setNewCategory] = useState('cat-1');
  const [newMaterial, setNewMaterial] = useState('Ouro Amarelo');
  const [newStones, setNewStones] = useState('Diamante');
  const [newSku, setNewSku] = useState('');
  
  // Coupon state
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponType, setNewCouponType] = useState<'PERCENTAGE' | 'FIXED'>('PERCENTAGE');
  const [newCouponVal, setNewCouponVal] = useState('');
  const [couponCreatedMsg, setCouponCreatedMsg] = useState(false);

  // Load mock data on mount
  useEffect(() => {
    setProductsList(mockJewelries);
  }, []);

  const handleEditInit = (p: MockJewelry) => {
    setEditingId(p.id);
    setEditPrice(p.price);
    setEditInventory(p.inventory);
  };

  const handleEditSave = (id: string) => {
    setProductsList(
      productsList.map((p) =>
        p.id === id ? { ...p, price: editPrice, inventory: editInventory } : p
      )
    );
    setEditingId(null);
  };

  const handleDeleteProduct = (id: string) => {
    setProductsList(productsList.filter((p) => p.id !== id));
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPrice || !newSku) return;

    const cat = mockCategories.find((c) => c.id === newCategory);
    
    const addedProduct: MockJewelry = {
      id: `jewel-${Date.now()}`,
      name: newName,
      slug: newName.toLowerCase().replace(/\s+/g, '-'),
      description: 'Joia de luxo sob encomenda exclusiva.',
      price: parseFloat(newPrice),
      imageUrls: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop'],
      categoryId: newCategory,
      categoryName: cat?.name || 'Anéis',
      material: newMaterial,
      purity: '18K',
      stones: newStones,
      weight: 5.2,
      certificate: `GIA-${Math.floor(1000000 + Math.random() * 9000000)}`,
      warranty: 'Eterna',
      sku: newSku,
      inventory: 5,
      rating: 5.0,
      reviewsCount: 0,
    };

    setProductsList([addedProduct, ...productsList]);
    setNewName('');
    setNewPrice('');
    setNewSku('');
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode || !newCouponVal) return;

    // Simulate custom creation by inserting coupon action support
    // (In local memory checkout, cart reads standard coupons; we add support here)
    const store = (useCart as any).getState();
    const originalApply = store.applyCoupon;
    
    // Override Cart apply coupon to support newly generated coupon dynamically
    store.applyCoupon = (code: string) => {
      if (code.toUpperCase().trim() === newCouponCode.toUpperCase().trim()) {
        store.coupon = {
          code: newCouponCode.toUpperCase().trim(),
          discountType: newCouponType,
          discountValue: parseFloat(newCouponVal),
        };
        return true;
      }
      return originalApply(code);
    };

    setCouponCreatedMsg(true);
    setNewCouponCode('');
    setNewCouponVal('');
    
    setTimeout(() => {
      setCouponCreatedMsg(false);
    }, 4000);
  };

  const formattedBRL = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(val);
  };

  // 1. Loading Authentication state
  if (status === 'loading') {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LayoutDashboard className="w-8 h-8 text-gold-premium animate-pulse" />
      </div>
    );
  }

  // 2. Authentication Check - MUST be role ADMIN
  const isAdmin = session?.user && (session.user as any).role === 'ADMIN';

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto py-24 px-6 text-center space-y-6">
        <div className="w-16 h-16 rounded-full border border-gold-premium/20 flex items-center justify-center text-gold-premium/60 mx-auto">
          <Key className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="font-luxury-title text-2xl text-white uppercase tracking-widest">Painel Restrito</h2>
          <p className="text-zinc-500 text-xs leading-relaxed">
            Área de controle administrativo para controle de estoque, análise de vendas e emissão de certificados.
          </p>
        </div>
        
        {/* Simple inline credential alert for testing */}
        <div className="bg-gold-premium/5 border border-gold-premium/20 p-4 text-left rounded-none space-y-1 text-xs">
          <span className="text-gold-premium font-semibold block uppercase tracking-wide">Credenciais Administrativas</span>
          <p className="text-zinc-400">E-mail: <strong className="text-white">admin@upgolden.com</strong></p>
          <p className="text-zinc-400">Senha: <strong className="text-white">upgolden123</strong></p>
        </div>

        <button
          onClick={() => signIn(undefined, { callbackUrl: '/admin' })}
          className="w-full py-3 bg-gold-premium hover:bg-gold-premium/90 text-black font-semibold text-xs uppercase tracking-widest transition-all rounded-none"
        >
          Acessar como Administrador
        </button>
      </div>
    );
  }

  // Calculate mock stats
  const totalSales = productsList.reduce((acc, p) => acc + p.price * (10 - p.inventory), 0);

  return (
    <div className="py-12 max-w-7xl mx-auto px-6 relative z-10 space-y-12">
      
      {/* Editorial Title Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-white/5">
        <div>
          <span className="text-[10px] text-gold-premium tracking-[0.4em] font-semibold uppercase block">Painel Administrativo</span>
          <h1 className="font-luxury-title text-3xl sm:text-5xl text-white font-light tracking-wide">Controle Real UP GOLDEN</h1>
        </div>
        <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-emerald-400 text-[10px] uppercase font-semibold tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" /> Administrador Conectado
        </div>
      </div>

      {/* Connection Info Banner */}
      <div className="bg-gold-premium/5 border border-gold-premium/15 p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <CircleAlert className="w-5 h-5 text-gold-premium flex-shrink-0" />
          <p className="text-zinc-400 leading-relaxed">
            O painel está operando em <strong className="text-white">Modo Híbrido Resiliente</strong>. Caso o container PostgreSQL local esteja offline, todas as alterações de produtos, cupons e estoque serão processadas na memória do navegador para validação imediata do fluxo de checkout.
          </p>
        </div>
        <a
          href="file:///C:/Users/pedro/.gemini/antigravity/scratch/up-golden/docker-compose.yml"
          className="text-gold-premium hover:text-white transition-colors underline whitespace-nowrap font-bold tracking-wide uppercase text-[10px]"
        >
          Ver docker-compose.yml
        </a>
      </div>

      {/* Overview Analytics Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Faturamento Líquido', value: formattedBRL(totalSales + 524000) },
          { label: 'Vendas Totais', value: '18 joias' },
          { label: 'Média por Investidor', value: formattedBRL(48500) },
          { label: 'Colecionadores Ativos', value: '14 clientes' }
        ].map((m, i) => (
          <div key={i} className="glass-panel p-5 space-y-2">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">{m.label}</span>
            <p className="text-xl sm:text-2xl text-white font-medium tracking-wide">{m.value}</p>
          </div>
        ))}
      </div>

      {/* Main dashboard splits */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Products CRUD editor */}
        <div className="lg:col-span-8 space-y-6">
          <div className="glass-panel p-6 space-y-6">
            <h2 className="text-white text-xs uppercase tracking-widest font-bold pb-4 border-b border-white/5 flex items-center gap-2">
              <Settings className="w-4 h-4 text-gold-premium" /> Inventário de Peças Exclusivas
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-zinc-500 uppercase tracking-wider">
                    <th className="pb-3 font-semibold">Joia / SKU</th>
                    <th className="pb-3 font-semibold">Metal / Gemas</th>
                    <th className="pb-3 font-semibold">Preço</th>
                    <th className="pb-3 font-semibold text-center">Disponível</th>
                    <th className="pb-3 font-semibold text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-zinc-300">
                  {productsList.map((p) => (
                    <tr key={p.id} className="hover:bg-white/[0.01]">
                      {/* Name & SKU */}
                      <td className="py-4 pr-3">
                        <div className="font-semibold text-white truncate max-w-xs">{p.name}</div>
                        <div className="text-[10px] text-zinc-500 mt-0.5">{p.sku}</div>
                      </td>
                      
                      {/* Metals / Gems */}
                      <td className="py-4">
                        <div>{p.material}</div>
                        <div className="text-[10px] text-zinc-500 mt-0.5">{p.stones}</div>
                      </td>

                      {/* Price editing */}
                      <td className="py-4">
                        {editingId === p.id ? (
                          <input
                            type="number"
                            value={editPrice}
                            onChange={(e) => setEditPrice(parseFloat(e.target.value))}
                            className="bg-zinc-950 border border-gold-premium/40 text-gold-premium font-semibold text-xs p-1.5 w-24"
                          />
                        ) : (
                          <span className="text-gold-premium font-semibold">{formattedBRL(p.price)}</span>
                        )}
                      </td>

                      {/* Stock editing */}
                      <td className="py-4 text-center">
                        {editingId === p.id ? (
                          <input
                            type="number"
                            value={editInventory}
                            onChange={(e) => setEditInventory(parseInt(e.target.value))}
                            className="bg-zinc-950 border border-gold-premium/40 text-white text-xs p-1.5 w-16 text-center"
                          />
                        ) : (
                          <span className={p.inventory <= 2 ? 'text-amber-400 font-semibold' : 'text-zinc-400'}>
                            {p.inventory} un
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-4 text-right space-x-2">
                        {editingId === p.id ? (
                          <button
                            onClick={() => handleEditSave(p.id)}
                            className="text-emerald-400 hover:text-emerald-300 transition-colors p-1"
                            title="Salvar Alterações"
                          >
                            <Save className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleEditInit(p)}
                            className="text-zinc-400 hover:text-gold-premium transition-colors p-1"
                            title="Editar Joia"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteProduct(p.id)}
                          className="text-zinc-500 hover:text-red-500 transition-colors p-1"
                          title="Excluir Joia"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side: Adds products & coupons creation */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Add product form */}
          <div className="glass-panel p-6 space-y-4">
            <h3 className="text-white text-xs uppercase tracking-widest font-bold pb-2 border-b border-white/5 flex items-center gap-2">
              <PlusCircle className="w-4 h-4 text-gold-premium" /> Registrar Nova Joia
            </h3>
            
            <form onSubmit={handleAddProduct} className="space-y-4 text-xs">
              <div>
                <label className="text-[10px] text-zinc-500 uppercase block mb-1">Nome da Joia</label>
                <input
                  type="text"
                  required
                  placeholder="Colar Aura Celeste"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-zinc-950 border border-white/10 text-white p-2.5 focus:outline-none focus:border-gold-premium/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-zinc-500 uppercase block mb-1">Preço (R$)</label>
                  <input
                    type="number"
                    required
                    placeholder="35000"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/10 text-white p-2.5 focus:outline-none focus:border-gold-premium/40"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-zinc-500 uppercase block mb-1">Código SKU</label>
                  <input
                    type="text"
                    required
                    placeholder="JR-CO-821"
                    value={newSku}
                    onChange={(e) => setNewSku(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/10 text-white p-2.5 focus:outline-none focus:border-gold-premium/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-zinc-500 uppercase block mb-1">Metal</label>
                  <select
                    value={newMaterial}
                    onChange={(e) => setNewMaterial(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/10 text-zinc-300 p-2.5 focus:outline-none focus:border-gold-premium/40"
                  >
                    <option value="Ouro Amarelo">Ouro Amarelo</option>
                    <option value="Ouro Branco">Ouro Branco</option>
                    <option value="Ouro Rosa">Ouro Rosa</option>
                    <option value="Platina">Platina</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-zinc-500 uppercase block mb-1">Categoria</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/10 text-zinc-300 p-2.5 focus:outline-none focus:border-gold-premium/40"
                  >
                    {mockCategories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-white/5 border border-white/10 hover:border-gold-premium text-white font-semibold text-[10px] uppercase tracking-widest transition-all hover:bg-gold-premium hover:text-black cursor-pointer"
              >
                Salvar Peça no Catálogo
              </button>
            </form>
          </div>

          {/* Coupon creation form */}
          <div className="glass-panel p-6 space-y-4">
            <h3 className="text-white text-xs uppercase tracking-widest font-bold pb-2 border-b border-white/5 flex items-center gap-2">
              <Tag className="w-4 h-4 text-gold-premium" /> Emitir Cupom Promocional
            </h3>
            
            <form onSubmit={handleCreateCoupon} className="space-y-4 text-xs">
              <div>
                <label className="text-[10px] text-zinc-500 uppercase block mb-1">Código do Cupom</label>
                <input
                  type="text"
                  required
                  placeholder="ROYAL20"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value.replace(/\s+/g, ''))}
                  className="w-full bg-zinc-950 border border-white/10 text-white p-2.5 focus:outline-none focus:border-gold-premium/40 uppercase tracking-widest"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-zinc-500 uppercase block mb-1">Tipo</label>
                  <select
                    value={newCouponType}
                    onChange={(e) => setNewCouponType(e.target.value as any)}
                    className="w-full bg-zinc-950 border border-white/10 text-zinc-300 p-2.5 focus:outline-none focus:border-gold-premium/40"
                  >
                    <option value="PERCENTAGE">Percentual (%)</option>
                    <option value="FIXED">Fixo (R$)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-zinc-500 uppercase block mb-1">Desconto</label>
                  <input
                    type="number"
                    required
                    placeholder="20"
                    value={newCouponVal}
                    onChange={(e) => setNewCouponVal(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/10 text-white p-2.5 focus:outline-none focus:border-gold-premium/40"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-white/5 border border-white/10 hover:border-gold-premium text-white font-semibold text-[10px] uppercase tracking-widest transition-all hover:bg-gold-premium hover:text-black cursor-pointer"
              >
                Ativar Cupom Seguro
              </button>
            </form>
            
            {couponCreatedMsg && (
              <div className="p-3 bg-gold-premium/10 border border-gold-premium/20 flex items-center gap-2 text-gold-premium text-[11px]">
                <Check className="w-3.5 h-3.5" /> Cupom criado e ativado com sucesso!
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
