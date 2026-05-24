import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(helmet());
app.use(express.json());

import authRoutes from './routes/authRoutes';
import crmRoutes from './routes/crmRoutes';
import hrRoutes from './routes/hrRoutes';
import financeRoutes from './routes/financeRoutes';
import chatbotRoutes from './routes/chatbotRoutes';
import supportRoutes from './routes/supportRoutes';
import paymentRoutes from './routes/paymentRoutes';
import notificationRoutes from './routes/notificationRoutes';
import adminRoutes from './routes/adminRoutes';
import blogRoutes from './routes/blogRoutes';
import marketingRoutes from './routes/marketingRoutes';
import employeeRoutes from './routes/employeeRoutes';
import holidayRoutes from './routes/holidayRoutes';
import assetRoutes from './routes/assetRoutes';
import { startAutomationEngine } from './services/automationService';

// Basic Route
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', message: 'Business Services Portal API is running' });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/crm', crmRoutes);
app.use('/api/hr', hrRoutes);
app.use('/api/finance', financeRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/support', supportRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/marketing', marketingRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/holidays', holidayRoutes);
app.use('/api/assets', assetRoutes);
// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  startAutomationEngine();
});
