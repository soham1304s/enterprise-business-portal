import { Router } from 'express';
import { chat } from '../controllers/chatbotController';

const router = Router();

// Public route for the chatbot
router.post('/', chat);

export default router;
