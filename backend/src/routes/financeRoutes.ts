import { Router } from 'express';
import { getInvoices, createInvoice, updateInvoiceStatus, getServices } from '../controllers/financeController';
import { authenticateToken } from '../middlewares/authMiddleware';

const router = Router();

// Protect all finance routes
router.use(authenticateToken);

router.get('/services', getServices);

router.get('/invoices', getInvoices);
router.post('/invoices', createInvoice);
router.patch('/invoices/:id/status', updateInvoiceStatus);

export default router;
