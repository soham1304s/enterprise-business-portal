import { Router } from 'express';
import { createOrder, verifyPayment } from '../controllers/paymentController';
import { authenticateToken } from '../middlewares/authMiddleware';

const router = Router();

router.use(authenticateToken);

router.post('/order', createOrder);
router.post('/verify', verifyPayment);

export default router;
