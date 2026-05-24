import { Router } from 'express';
import { getTickets, createTicket, updateTicketStatus } from '../controllers/supportController';
import { authenticateToken } from '../middlewares/authMiddleware';

const router = Router();

router.use(authenticateToken);

router.get('/', getTickets);
router.post('/', createTicket);
router.patch('/:id/status', updateTicketStatus);

export default router;
