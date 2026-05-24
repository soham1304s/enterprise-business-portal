import { Router } from 'express';
import { getLeads, createLead, updateLeadStatus } from '../controllers/crmController';
import { authenticateToken } from '../middlewares/authMiddleware';

const router = Router();

// Protect all CRM routes
router.use(authenticateToken);

router.get('/leads', getLeads);
router.post('/leads', createLead);
router.patch('/leads/:id/status', updateLeadStatus);

export default router;
