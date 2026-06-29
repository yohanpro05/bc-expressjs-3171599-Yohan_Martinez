import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({ connectionString: process.env['DATABASE_URL']! });
const prisma = new PrismaClient({ adapter });

async function main(): Promise<void> {
  console.log('🌱 Iniciando seed de Ferretería...');

  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  const herramientas = await prisma.category.upsert({
    where: { name: 'Herramientas Manuales' },
    update: {},
    create: { name: 'Herramientas Manuales', description: 'Martillos, destornilladores, llaves, etc.' },
  });

  const electricidad = await prisma.category.upsert({
    where: { name: 'Electricidad' },
    update: {},
    create: { name: 'Electricidad', description: 'Cables, interruptores, enchufes' },
  });

  const plomeria = await prisma.category.upsert({
    where: { name: 'Plomería' },
    update: {},
    create: { name: 'Plomería', description: 'Tuberías, llaves de paso, conectores' },
  });

  const pintura = await prisma.category.upsert({
    where: { name: 'Pintura' },
    update: {},
    create: { name: 'Pintura', description: 'Pinturas, brochas, rodillos' },
  });

  const products = [
    { name: 'Martillo de Uña 16oz', description: 'Martillo de acero forjado con mango de fibra', price: 15.99, stock: 40, sku: 'FER-HM-001', categoryId: herramientas.id },
    { name: 'Destornillador Plano 6"', description: 'Destornillador de punta plana con mango ergonómico', price: 6.50, stock: 80, sku: 'FER-HM-002', categoryId: herramientas.id },
    { name: 'Cable THW #12', description: 'Cable eléctrico calibre 12 (rollo 100m)', price: 45.00, stock: 15, sku: 'FER-EL-001', categoryId: electricidad.id },
    { name: 'Interruptor Sencillo', description: 'Interruptor de luz blanco estándar', price: 3.99, stock: 200, sku: 'FER-EL-002', categoryId: electricidad.id },
    { name: 'Tubería PVC 1/2"', description: 'Tubería de PVC para agua fría (3m)', price: 8.50, stock: 60, sku: 'FER-PL-001', categoryId: plomeria.id },
    { name: 'Llave de Paso 1/2"', description: 'Llave de paso de latón cromado', price: 12.00, stock: 35, sku: 'FER-PL-002', categoryId: plomeria.id },
    { name: 'Pintura Blanca Mate 4L', description: 'Pintura vinílica blanca mate para interiores', price: 28.99, stock: 25, sku: 'FER-PT-001', categoryId: pintura.id },
    { name: 'Brocha Plana 2"', description: 'Brocha de cerdas sintéticas de 2 pulgadas', price: 4.50, stock: 90, sku: 'FER-PT-002', categoryId: pintura.id },
  ];

  const result = await prisma.product.createMany({ data: products });
  console.log(`✅ Seed completo: ${result.count} productos creados en ${products.length > 0 ? '5 categorías' : '0 categorías'}`);
}

main()
  .catch((err: unknown) => {
    console.error('❌ Error en seed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
