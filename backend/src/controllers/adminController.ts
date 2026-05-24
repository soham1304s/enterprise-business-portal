import { Request, Response } from 'express';
import prisma from '../prisma';

// Helper to check Super Admin access
const requireSuperAdmin = (req: Request, res: Response) => {
  if ((req as any).user?.role !== 'SUPER_ADMIN') {
    res.status(403).json({ error: 'Access denied. Super Admin only.' });
    return false;
  }
  return true;
};

export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  if (!requireSuperAdmin(req, res)) return;
  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true, firstName: true, lastName: true, role: true, isApproved: true, createdAt: true }
    });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

export const toggleUserApproval = async (req: Request, res: Response): Promise<void> => {
  if (!requireSuperAdmin(req, res)) return;
  try {
    const { id } = req.params;
    const { isApproved } = req.body;

    await prisma.user.update({
      where: { id: id as string },
      data: { isApproved }
    });

    res.status(200).json({ message: 'User approval status updated.' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user' });
  }
};

export const getAdminAnalytics = async (req: Request, res: Response): Promise<void> => {
  if (!requireSuperAdmin(req, res)) return;
  try {
    const totalUsers = await prisma.user.count();
    const activeJobs = await prisma.job.count({ where: { status: 'OPEN' } });
    const totalRevenue = await prisma.invoice.aggregate({
      where: { status: 'PAID' },
      _sum: { amount: true }
    });

    res.status(200).json({
      totalUsers,
      activeJobs,
      revenue: totalRevenue._sum.amount || 0,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
};
