import 'dotenv/config';
import { connectDB, disconnectDB } from './lib/mongoose';
import { Category } from './models/category.model';
import { Product } from './models/product.model';

async function seed(): Promise<void> {
  await connectDB();

  await Product.deleteMany({});
  await Category.deleteMany({});
  console.log('Collections cleared');

  const [herramientas, electricidad, plomeria, pintura] = await Category.insertMany([
    { name: 'Herramientas Manuales', description: 'Martillos, destornilladores, llaves, etc.' },
    { name: 'Electricidad', description: 'Cables, interruptores, enchufes' },
    { name: 'Plomería', description: 'Tuberías, llaves de paso, conectores' },
    { name: 'Pintura', description: 'Pinturas, brochas, rodillos' },
  ]);
  console.log('Categories inserted');

  await Product.insertMany([
    { name: 'Martillo de Uña 16oz', description: 'Martillo de acero forjado con mango de fibra', price: 15.99, stock: 40, sku: 'FER-HM-001', category: herramientas._id },
    { name: 'Destornillador Plano 6"', description: 'Destornillador de punta plana con mango ergonómico', price: 6.50, stock: 80, sku: 'FER-HM-002', category: herramientas._id },
    { name: 'Cable THW #12', description: 'Cable eléctrico calibre 12 (rollo 100m)', price: 45.00, stock: 15, sku: 'FER-EL-001', category: electricidad._id },
    { name: 'Interruptor Sencillo', description: 'Interruptor de luz blanco estándar', price: 3.99, stock: 200, sku: 'FER-EL-002', category: electricidad._id },
    { name: 'Tubería PVC 1/2"', description: 'Tubería de PVC para agua fría (3m)', price: 8.50, stock: 60, sku: 'FER-PL-001', category: plomeria._id },
    { name: 'Llave de Paso 1/2"', description: 'Llave de paso de latón cromado', price: 12.00, stock: 35, sku: 'FER-PL-002', category: plomeria._id },
    { name: 'Pintura Blanca Mate 4L', description: 'Pintura vinílica blanca mate para interiores', price: 28.99, stock: 25, sku: 'FER-PT-001', category: pintura._id },
    { name: 'Brocha Plana 2"', description: 'Brocha de cerdas sintéticas de 2 pulgadas', price: 4.50, stock: 90, sku: 'FER-PT-002', category: pintura._id },
  ]);
  console.log('Products inserted');

  console.log('Seed completed successfully');
  await disconnectDB();
}

seed().catch((err: unknown) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
