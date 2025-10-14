import type { NextApiResponse } from 'next';
import { withRole, type AuthenticatedRequest } from '@/lib/middleware';
import { getInvestmentById, deleteInvestment } from '@/lib/services/investmentService';
import type { Investment } from '@/lib/models/investment';

type InvestmentResponse = {
  success: boolean;
  message: string;
  data?: Investment;
};

/**
 * DELETE /api/inversiones/:id - Delete investment (admin only)
 */
async function handler(
  req: AuthenticatedRequest,
  res: NextApiResponse<InvestmentResponse>
) {
  const { id } = req.query;

  if (typeof id !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'ID de inversión inválido'
    });
  }

  if (req.method === 'DELETE') {
    // Check if investment exists
    const investment = getInvestmentById(id);

    if (!investment) {
      return res.status(404).json({
        success: false,
        message: 'Inversión no encontrada'
      });
    }

    // Delete investment
    const deleted = deleteInvestment(id);

    if (deleted) {
      return res.status(200).json({
        success: true,
        message: 'Inversión eliminada exitosamente',
        data: investment
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Error al eliminar la inversión'
    });
  }

  return res.status(405).json({
    success: false,
    message: 'Método no permitido'
  });
}

// Export with admin role middleware
export default withRole(['admin'])(handler);
