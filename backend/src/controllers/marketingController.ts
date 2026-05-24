import { Request, Response } from 'express';
import prisma from '../prisma';

export const getMarketingStats = async (req: Request, res: Response): Promise<void> => {
  try {
    const analytics = await prisma.marketingAnalytics.findMany({
      orderBy: { createdAt: 'asc' },
      take: 12
    });

    const activeCampaigns = await prisma.campaign.count({
      where: { status: 'ACTIVE' }
    });

    let totalVisitors = 0;
    let totalLeads = 0;
    
    analytics.forEach(a => {
      totalVisitors += a.visitors;
      totalLeads += a.leads;
    });

    const conversionRate = totalVisitors > 0 ? ((totalLeads / totalVisitors) * 100).toFixed(2) : "0.00";

    // Format trafficData for Recharts
    const trafficData = analytics.map(a => ({
      name: a.month,
      visitors: a.visitors,
      leads: a.leads
    }));

    res.status(200).json({
      totalVisitors,
      totalLeads,
      conversionRate: parseFloat(conversionRate),
      activeCampaigns,
      trafficData
    });
  } catch (error) {
    console.error('Error fetching marketing stats:', error);
    res.status(500).json({ error: 'Failed to fetch marketing stats' });
  }
};

export const getCampaigns = async (req: Request, res: Response): Promise<void> => {
  try {
    const campaigns = await prisma.campaign.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json(campaigns);
  } catch (error) {
    console.error('Error fetching campaigns:', error);
    res.status(500).json({ error: 'Failed to fetch campaigns' });
  }
};

export const createCampaign = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, platform, budget, status } = req.body;
    
    const campaign = await prisma.campaign.create({
      data: {
        name,
        platform,
        budget: parseFloat(budget),
        status: status || 'ACTIVE'
      }
    });
    res.status(201).json(campaign);
  } catch (error) {
    console.error('Error creating campaign:', error);
    res.status(500).json({ error: 'Failed to create campaign' });
  }
};
