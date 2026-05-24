import { Router } from 'express';
import { getAllUsers, toggleUserApproval, getAdminAnalytics } from '../controllers/adminController';
import { authenticateToken } from '../middlewares/authMiddleware';

const router = Router();

router.use(authenticateToken);

router.get('/users', getAllUsers);
router.put('/users/:id/approve', toggleUserApproval);
router.get('/analytics', getAdminAnalytics);

export default router;
