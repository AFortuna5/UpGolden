import type { Metadata } from 'next';
import './globals.css';
import Providers from '@/components/Providers';
import LuxuryCursor from '@/components/LuxuryCursor';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';

export const metadata: Metadata = {
  title: 'UP GOLDEN • Joalheria de Luxo Internacional',
  description: 'Descubra a coleção de alta joalheria cinematográfica UP GOLDEN. Anéis de brilhantes, solitários em ouro 18k, colares de luxo, Riviera de esmeraldas e relógios suíços com certificado GIA de autenticidade.',
  keywords: 'joalheria de luxo, up golden, anel de ouro, diamante solitario, colar esmeralda, riviera ouro branco, relogio suiço, gia certificado, joias premium',
  authors: [{ name: 'UP GOLDEN Haute Joaillerie' }],
  openGraph: {
    title: 'UP GOLDEN • Joalheria de Luxo Internacional',
    description: 'Elegância eterna esculpida em ouro. Joias exclusivas de alto padrão com gemas certificadas e frete seguro com cobertura total.',
    url: 'https://up-golden.vercel.app',
    siteName: 'UP GOLDEN',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: 'UP GOLDEN Luxury Jewelry Collection',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UP GOLDEN • Joalheria de Luxo',
    description: 'Elegância eterna esculpida em ouro. Joias exclusivas de alto padrão com gemas certificadas.',
    images: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop'],
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-dark-bg text-white font-sans selection:bg-gold-dark selection:text-white antialiased overflow-x-hidden">
        <Providers>
          {/* Ambient Glows */}
          <div className="ambient-glow w-[500px] h-[500px] -top-64 -left-64 opacity-50" />
          <div className="ambient-glow w-[600px] h-[600px] top-[40vh] -right-96 opacity-30" />
          <div className="ambient-glow w-[500px] h-[500px] bottom-0 -left-64 opacity-25" />
          
          {/* Custom Interactive Elements */}
          <LuxuryCursor />
          <CartDrawer />
          
          {/* Main Layout */}
          <Header />
          <main className="flex-1 flex flex-col relative z-10">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
