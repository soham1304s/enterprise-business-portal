import { Router } from 'express';
import { getPosts, getPostBySlug, createPost } from '../controllers/blogController';
import { authenticateToken } from '../middlewares/authMiddleware';

const router = Router();

// Public routes
router.get('/', getPosts);
router.get('/:slug', getPostBySlug);

// Protected routes
router.post('/', authenticateToken, createPost);

export default router;
