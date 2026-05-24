import { Router } from 'express';
import { getEmployees, getEmployeeStats, createEmployee, deleteEmployee, getProfile, updateProfile, getOrgChart } from '../controllers/employeeController';
import { authenticateToken } from '../middlewares/authMiddleware';

const router = Router();

router.use(authenticateToken);

router.get('/', getEmployees);
router.get('/stats', getEmployeeStats);
router.get('/profile/me', getProfile);
router.get('/org-chart', getOrgChart);
router.put('/profile/:id', updateProfile);
router.post('/', createEmployee);
router.delete('/:id', deleteEmployee);

export default router;
