import { Router } from 'express';
import { getJobs, getJobById, createJob, applyToJob, getJobApplications, getTalentPool } from '../controllers/hrController';
import { authenticateToken } from '../middlewares/authMiddleware';

const router = Router();

// Public Routes (For Careers Page)
router.get('/jobs', getJobs);
router.get('/jobs/:id', getJobById);

import { upload } from '../middlewares/uploadMiddleware';

// Protected Routes
router.post('/jobs', authenticateToken, createJob);
router.post('/jobs/:jobId/apply', authenticateToken, upload.single('resume'), applyToJob);
router.get('/jobs/:id/applications', authenticateToken, getJobApplications);
router.get('/talent', authenticateToken, getTalentPool);

export default router;
