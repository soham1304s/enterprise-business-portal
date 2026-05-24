import { Request, Response } from 'express';
import prisma from '../prisma';

export const getTickets = async (req: Request, res: Response): Promise<void> => {
  try {
    const tickets = await prisma.ticket.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { firstName: true, lastName: true, email: true } }
      }
    });
    res.status(200).json(tickets);
  } catch (error) {
    console.error('Error fetching tickets:', error);
    res.status(500).json({ error: 'Failed to fetch tickets' });
  }
};

export const createTicket = async (req: Request, res: Response): Promise<void> => {
  try {
    const { subject, description, priority, userId } = req.body;
    
    const newTicket = await prisma.ticket.create({
      data: {
        subject,
        description,
        priority: priority || 'MEDIUM',
        status: 'OPEN',
        userId
      }
    });
    
    res.status(201).json(newTicket);
  } catch (error) {
    console.error('Error creating ticket:', error);
    res.status(500).json({ error: 'Failed to create ticket' });
  }
};

export const updateTicketStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    const { status } = req.body; // OPEN, IN_PROGRESS, RESOLVED, CLOSED
    
    const ticket = await prisma.ticket.update({
      where: { id },
      data: { status }
    });
    
    res.status(200).json(ticket);
  } catch (error) {
    console.error('Error updating ticket status:', error);
    res.status(500).json({ error: 'Failed to update ticket status' });
  }
};
