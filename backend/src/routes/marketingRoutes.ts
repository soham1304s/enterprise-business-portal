import { Router } from 'express';
import { getMarketingStats, getCampaigns, createCampaign } from '../controllers/marketingController';
import { authenticateToken } from '../middlewares/authMiddleware';

const router = Router();

router.use(authenticateToken);

router.get('/stats', getMarketingStats);
router.get('/campaigns', getCampaigns);
router.post('/campaigns', createCampaign);

export default router;
