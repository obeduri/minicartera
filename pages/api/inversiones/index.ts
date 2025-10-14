import type { NextApiResponse } from 'next';
import { withAuth, withRole, type AuthenticatedRequest } from '@/lib/middleware';
import { getAllInvestments, createInvestment, getInvestmentStats } from '@/lib/services/investmentService';
import { validateInvestment } from '@/lib/validators/investmentValidator';
import type { Investment } from '@/lib/models/investment';

type InvestmentsResponse = {
  success: boolean;
  message?: string;
  data?: Investment[];
  stats?: ReturnType<typeof getInvestmentStats>;
};

/**
 * GET /api/inversiones - List all investments (protected)
 * POST /api/inversiones - Create new investment (admin only)
 */
async function handler(
  req: AuthenticatedRequest,
  res: NextApiResponse<InvestmentsResponse>
) {
  // GET - List all investments
  if (req.method === 'GET') {
    const investments = getAllInvestments();
    const stats = getInvestmentStats();

    return res.status(200).json({
      success: true,
      data: investments,
      stats
    });
  }

  // POST - Create new investment (admin only)
  if (req.method === 'POST') {
    // Validate request body
    const validation = validateInvestment(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: `Error de validación: ${validation.error.issues.map(e => e.message).join(', ')}`
      });
    }

    const newInvestment = createInvestment(validation.data);

    return res.status(201).json({
      success: true,
      message: 'Inversión creada exitosamente',
      data: [newInvestment]
    });
  }

  return res.status(405).json({
    success: false,
    message: 'Método no permitido'
  });
}

// Export with appropriate middleware
export default function (req: AuthenticatedRequest, res: NextApiResponse<InvestmentsResponse>) {
  if (req.method === 'GET') {
    // GET requires authentication only
    return withAuth(handler)(req, res);
  }

  if (req.method === 'POST') {
    // POST requires admin role
    return withRole(['admin'])(handler)(req, res);
  }

  return handler(req, res);
}
