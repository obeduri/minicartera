export type InvestmentType = 'acciones' | 'bonos' | 'fondos' | 'criptomonedas' | 'inmobiliario';

export interface Investment {
  id: string;
  cliente: string;
  activo: string;
  monto: number;
  tipo: InvestmentType;
  fecha: string;
  rentabilidad: number; // Percentage
}

export interface CreateInvestmentDTO {
  cliente: string;
  activo: string;
  monto: number;
  tipo: InvestmentType;
  rentabilidad: number;
}
