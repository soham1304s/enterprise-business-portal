import { Request, Response } from 'express';
import prisma from '../prisma';

export const getLeads = async (req: Request, res: Response): Promise<void> => {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        assignee: {
          select: { id: true, firstName: true, lastName: true }
        }
      }
    });
    res.status(200).json(leads);
  } catch (error) {
    console.error('Error fetching leads:', error);
    res.status(500).json({ error: 'Failed to fetch leads' });
  }
};

export const createLead = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, phone, source, status, score, assignedTo } = req.body;
    
    const newLead = await prisma.lead.create({
      data: {
        name,
        email,
        phone,
        source: source || 'Website',
        status: status || 'NEW',
        score: score || 0,
        assignedTo
      }
    });
    
    res.status(201).json(newLead);
  } catch (error) {
    console.error('Error creating lead:', error);
    res.status(500).json({ error: 'Failed to create lead' });
  }
};

export const updateLeadStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    const { status } = req.body;
    
    const updatedLead = await prisma.lead.update({
      where: { id },
      data: { status }
    });
    
    res.status(200).json(updatedLead);
  } catch (error) {
    console.error('Error updating lead status:', error);
    res.status(500).json({ error: 'Failed to update lead status' });
  }
};
