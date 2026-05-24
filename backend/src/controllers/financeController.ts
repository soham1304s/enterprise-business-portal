import { Request, Response } from 'express';
import prisma from '../prisma';

export const getInvoices = async (req: Request, res: Response): Promise<void> => {
  try {
    const invoices = await prisma.invoice.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { firstName: true, lastName: true, company: true } },
        service: { select: { name: true, category: true } }
      }
    });
    res.status(200).json(invoices);
  } catch (error) {
    console.error('Error fetching invoices:', error);
    res.status(500).json({ error: 'Failed to fetch invoices' });
  }
};

export const createInvoice = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId, serviceId, amount, dueDate } = req.body;
    
    const invoice = await prisma.invoice.create({
      data: {
        userId,
        serviceId,
        amount,
        dueDate: new Date(dueDate),
        status: 'PENDING'
      },
      include: {
        user: { select: { firstName: true, lastName: true } },
        service: { select: { name: true } }
      }
    });
    
    res.status(201).json(invoice);
  } catch (error) {
    console.error('Error creating invoice:', error);
    res.status(500).json({ error: 'Failed to create invoice' });
  }
};

export const updateInvoiceStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    const { status } = req.body; // PENDING, PAID, CANCELLED
    
    const invoice = await prisma.invoice.update({
      where: { id },
      data: { status }
    });
    
    res.status(200).json(invoice);
  } catch (error) {
    console.error('Error updating invoice status:', error);
    res.status(500).json({ error: 'Failed to update invoice status' });
  }
};

export const getServices = async (req: Request, res: Response): Promise<void> => {
  try {
    const services = await prisma.service.findMany({
      orderBy: { name: 'asc' }
    });
    res.status(200).json(services);
  } catch (error) {
    console.error('Error fetching services:', error);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
};
