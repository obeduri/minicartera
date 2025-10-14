import { z } from 'zod';

export const createInvestmentSchema = z.object({
  cliente: z.string().min(1, 'Cliente es requerido').max(100),
  activo: z.string().min(1, 'Activo es requerido').max(100),
  monto: z.number().positive('Monto debe ser positivo'),
  tipo: z.enum(['acciones', 'bonos', 'fondos', 'criptomonedas', 'inmobiliario'], {
    message: 'Tipo de inversión inválido'
  }),
  rentabilidad: z.number().min(-100, 'Rentabilidad mínima: -100%').max(1000, 'Rentabilidad máxima: 1000%')
});

export type CreateInvestmentInput = z.infer<typeof createInvestmentSchema>;

/**
 * Validate investment data
 */
export function validateInvestment(data: unknown) {
  return createInvestmentSchema.safeParse(data);
}
