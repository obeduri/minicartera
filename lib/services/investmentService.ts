import type { Investment, CreateInvestmentDTO } from '../models/investment';

// In-memory storage for investments
let investments: Investment[] = [
  {
    id: '1',
    cliente: 'Juan Pérez',
    activo: 'Apple Inc. (AAPL)',
    monto: 50000,
    tipo: 'acciones',
    fecha: '2024-01-15',
    rentabilidad: 12.5
  },
  {
    id: '2',
    cliente: 'María García',
    activo: 'Bonos del Tesoro USA',
    monto: 100000,
    tipo: 'bonos',
    fecha: '2024-02-20',
    rentabilidad: 4.2
  },
  {
    id: '3',
    cliente: 'Carlos López',
    activo: 'Vanguard S&P 500 ETF',
    monto: 75000,
    tipo: 'fondos',
    fecha: '2024-03-10',
    rentabilidad: 8.7
  },
  {
    id: '4',
    cliente: 'Ana Martínez',
    activo: 'Bitcoin',
    monto: 30000,
    tipo: 'criptomonedas',
    fecha: '2024-04-05',
    rentabilidad: 25.3
  }
];

let nextId = 5;

/**
 * Get all investments
 */
export function getAllInvestments(): Investment[] {
  return investments;
}

/**
 * Get investment by ID
 */
export function getInvestmentById(id: string): Investment | undefined {
  return investments.find(inv => inv.id === id);
}

/**
 * Create new investment
 */
export function createInvestment(data: CreateInvestmentDTO): Investment {
  const newInvestment: Investment = {
    id: String(nextId++),
    ...data,
    fecha: new Date().toISOString().split('T')[0] // Current date in YYYY-MM-DD format
  };

  investments.push(newInvestment);
  return newInvestment;
}

/**
 * Delete investment by ID
 */
export function deleteInvestment(id: string): boolean {
  const initialLength = investments.length;
  investments = investments.filter(inv => inv.id !== id);
  return investments.length < initialLength;
}

/**
 * Get investments statistics
 */
export function getInvestmentStats() {
  const total = investments.length;
  const totalMonto = investments.reduce((sum, inv) => sum + inv.monto, 0);
  const avgRentabilidad = investments.reduce((sum, inv) => sum + inv.rentabilidad, 0) / total;

  const byType = investments.reduce((acc, inv) => {
    acc[inv.tipo] = (acc[inv.tipo] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return {
    total,
    totalMonto,
    avgRentabilidad: Number(avgRentabilidad.toFixed(2)),
    byType
  };
}
