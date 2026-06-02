import { PrismaClient, Role, DiscountType } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Clearing database...');
  await prisma.review.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.jewelry.deleteMany();
  await prisma.category.deleteMany();
  await prisma.address.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.user.deleteMany();

  console.log('Seeding users...');
  const hashedPassword = await bcrypt.hash('upgolden123', 10);
  
  const admin = await prisma.user.create({
    data: {
      email: 'admin@upgolden.com',
      name: 'Arthur Pendragon',
      password: hashedPassword,
      role: Role.ADMIN,
    },
  });

  const client = await prisma.user.create({
    data: {
      email: 'cliente@upgolden.com',
      name: 'Sophia Loren',
      password: hashedPassword,
      role: Role.USER,
    },
  });

  console.log('Seeding addresses...');
  const address = await prisma.address.create({
    data: {
      userId: client.id,
      street: 'Avenida Atlântica, 1702 - Copacabana',
      city: 'Rio de Janeiro',
      state: 'RJ',
      postalCode: '22021-001',
      country: 'Brasil',
      type: 'SHIPPING',
    },
  });

  console.log('Seeding coupons...');
  await prisma.coupon.createMany({
    data: [
      {
        code: 'GOLDEN10',
        discountType: DiscountType.PERCENTAGE,
        discountValue: 10,
        expiresAt: new Date('2028-12-31'),
        active: true,
      },
      {
        code: 'ROYAL1000',
        discountType: DiscountType.FIXED,
        discountValue: 1000,
        expiresAt: new Date('2028-12-31'),
        active: true,
      },
    ],
  });

  console.log('Seeding categories...');
  const aneis = await prisma.category.create({
    data: { name: 'Anéis', slug: 'aneis' },
  });
  const colares = await prisma.category.create({
    data: { name: 'Colares', slug: 'colares' },
  });
  const pulseiras = await prisma.category.create({
    data: { name: 'Pulseiras', slug: 'pulseiras' },
  });
  const brincos = await prisma.category.create({
    data: { name: 'Brincos', slug: 'brincos' },
  });
  const relogios = await prisma.category.create({
    data: { name: 'Relógios', slug: 'relogios' },
  });

  console.log('Seeding jewelry...');
  const products = [
    {
      name: 'Anel Solitário Aurum Imperial',
      slug: 'anel-solitario-aurum-imperial',
      description: 'Uma obra-prima eterna esculpida em ouro amarelo 18k, coroada com um majestoso diamante lapidação brilhante de 2.0 quilates de pureza excepcional. Cada detalhe reflete a tradição da alta joalheria mundial.',
      price: 48500.00,
      imageUrls: [
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=1000&auto=format&fit=crop'
      ],
      categoryId: aneis.id,
      material: 'Ouro Amarelo',
      purity: '18K',
      stones: 'Diamante',
      weight: 4.8,
      certificate: 'GIA-8349271',
      warranty: 'Eterna',
      sku: 'JR-AN-001',
      inventory: 5,
    },
    {
      name: 'Colar Égide de Diamantes',
      slug: 'colar-egide-de-diamantes',
      description: 'Uma cascata hipnotizante de ouro branco 18k cravejada com 45 diamantes selecionados individualmente. Feito sob medida para momentos memoráveis e presença cinematográfica.',
      price: 125000.00,
      imageUrls: [
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=1000&auto=format&fit=crop'
      ],
      categoryId: colares.id,
      material: 'Ouro Branco',
      purity: '18K',
      stones: 'Diamante',
      weight: 12.5,
      certificate: 'GIA-9482103',
      warranty: 'Eterna',
      sku: 'JR-CO-002',
      inventory: 3,
    },
    {
      name: 'Pulseira Riviera de Esmeraldas',
      slug: 'pulseira-riviera-de-esmeraldas',
      description: 'A sofisticação atemporal traduzida em uma pulseira Riviera de ouro branco cravejada com esmeraldas colombianas de cor verde profunda e diamantes de lapidação premium.',
      price: 89000.00,
      imageUrls: [
        'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop'
      ],
      categoryId: pulseiras.id,
      material: 'Ouro Branco',
      purity: '18K',
      stones: 'Esmeralda',
      weight: 8.2,
      certificate: 'GIA-2831948',
      warranty: 'Eterna',
      sku: 'JR-PU-003',
      inventory: 4,
    },
    {
      name: 'Brincos Cascade Gênese de Platina',
      slug: 'brincos-cascade-genese-de-platina',
      description: 'Elegância e leveza combinadas nesta joia escultural em platina 950 com pérolas negras do Taiti e brilhantes suspensos por elos invisíveis de alto brilho.',
      price: 37000.00,
      imageUrls: [
        'https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=1000&auto=format&fit=crop'
      ],
      categoryId: brincos.id,
      material: 'Platina',
      purity: '950',
      stones: 'Pérola Negra',
      weight: 6.4,
      certificate: 'GIA-7230198',
      warranty: 'Eterna',
      sku: 'JR-BR-004',
      inventory: 8,
    },
    {
      name: 'Cronógrafo Ouro Real Chrono 40',
      slug: 'cronografo-ouro-real-chrono-40',
      description: 'Um relógio de precisão excepcional com movimento automático suíço, caixa em ouro maciço 18k e mostrador em cristal de safira antirreflexo. Um tributo ao luxo cinematográfico.',
      price: 185000.00,
      imageUrls: [
        'https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop'
      ],
      categoryId: relogios.id,
      material: 'Ouro Amarelo',
      purity: '18K',
      stones: 'Nenhuma',
      weight: 145.0,
      certificate: 'COSC-92841',
      warranty: '10 Anos',
      sku: 'JR-RE-005',
      inventory: 2,
    },
    {
      name: 'Anel Aliança Eternity de Rubis',
      slug: 'anel-alianca-eternity-de-rubis',
      description: 'Aliança inteira cravejada com rubis de lapidação princesa montados sobre ouro rosa 18k. Design fino de prestígio internacional.',
      price: 29500.00,
      imageUrls: [
        'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop'
      ],
      categoryId: aneis.id,
      material: 'Ouro Rosa',
      purity: '18K',
      stones: 'Rubi',
      weight: 3.9,
      certificate: 'GIA-1928402',
      warranty: 'Eterna',
      sku: 'JR-AN-006',
      inventory: 6,
    }
  ];

  for (const item of products) {
    const jewelry = await prisma.jewelry.create({ data: item });
    
    // Seed review for each item
    await prisma.review.create({
      data: {
        userId: client.id,
        productId: jewelry.id,
        rating: 5,
        comment: 'Absolutamente deslumbrante. O brilho dos materiais sob a luz do dia é fascinante. O certificado de garantia e a embalagem de couro premium completam a experiência de luxo.',
      }
    });
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
