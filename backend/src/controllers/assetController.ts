import { Request, Response } from 'express';
import prisma from '../prisma';

export const getAssets = async (req: Request, res: Response) => {
  try {
    const assets = await prisma.asset.findMany({
      include: {
        assignedTo: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json(assets);
  } catch (error) {
    console.error('Error fetching assets:', error);
    res.status(500).json({ error: 'Failed to fetch assets' });
  }
};

export const createAsset = async (req: Request, res: Response) => {
  try {
    const { name, category, serialNumber, status, assignedToId } = req.body;
    const asset = await prisma.asset.create({
      data: {
        name,
        category,
        serialNumber,
        status,
        assignedToId: assignedToId || null,
      },
      include: { assignedTo: true },
    });
    res.status(201).json(asset);
  } catch (error) {
    console.error('Error creating asset:', error);
    res.status(500).json({ error: 'Failed to create asset' });
  }
};

export const updateAsset = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const { name, category, serialNumber, status, assignedToId } = req.body;
    const asset = await prisma.asset.update({
      where: { id },
      data: {
        name,
        category,
        serialNumber,
        status,
        assignedToId: assignedToId || null,
      },
      include: { assignedTo: true },
    });
    res.json(asset);
  } catch (error) {
    console.error('Error updating asset:', error);
    res.status(500).json({ error: 'Failed to update asset' });
  }
};

export const deleteAsset = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    await prisma.asset.delete({ where: { id } });
    res.json({ message: 'Asset deleted successfully' });
  } catch (error) {
    console.error('Error deleting asset:', error);
    res.status(500).json({ error: 'Failed to delete asset' });
  }
};
