// ============================================
// SCHEMAS — Dominio: Ferretería (Products)
// ============================================
import { z } from 'zod';

/**
 * Esquema de validación para la creación de un Producto
 */
export const createProductSchema = z.object({
  name: z.string()
    .min(1, { message: 'El nombre del producto es obligatorio' })
    .min(2, { message: 'El nombre debe tener al menos 2 caracteres' })
    .trim(),

  description: z.string()
    .min(1, { message: 'La descripción es obligatoria' })
    .min(5, { message: 'La descripción técnica debe tener al menos 5 caracteres' })
    .trim(),

  // Pasamos z.number() limpio y validamos el tipo con un mensaje personalizado dentro de .pipe() o directamente en los validadores
  price: z.number({ message: 'El precio debe ser un número' })
    .positive({ message: 'El precio de venta debe ser un número mayor a 0' }),

  stock: z.number({ message: 'El stock debe ser un número' })
    .int({ message: 'El stock de inventario debe ser un número entero' })
    .nonnegative({ message: 'El stock disponible no puede ser negativo' })
    .default(0),

  category: z.enum(['herramientas', 'pinturas', 'electricidad', 'plomeria']),

  active: z.boolean().default(true)
});

/**
 * Esquema de validación para la actualización parcial (PUT)
 */
export const updateProductSchema = createProductSchema.partial();

/**
 * Validación estricta para el parámetro ID de la URL (:id)
 */
export const idParamSchema = z.coerce.number()
  .int({ message: 'El ID de consulta debe ser un número entero' })
  .positive({ message: 'El ID de consulta debe ser un número positivo' });

// ============================================
// TIPOS INFERIDOS (Single Source of Truth)
// ============================================
export type CreateProductDto = z.infer<typeof createProductSchema>;
export type UpdateProductDto = z.infer<typeof updateProductSchema>;
export type IdParamDto = z.infer<typeof idParamSchema>;