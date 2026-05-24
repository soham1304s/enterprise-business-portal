import { Request, Response } from 'express';
import prisma from '../prisma';

export const getPosts = async (req: Request, res: Response): Promise<void> => {
  try {
    // Only return published posts for public access
    const posts = await prisma.post.findMany({
      where: { published: true },
      include: { author: { select: { firstName: true, lastName: true } } },
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
};

export const getPostBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;
    const post = await prisma.post.findUnique({
      where: { slug: slug as string },
      include: { author: { select: { firstName: true, lastName: true } } }
    });
    
    if (!post) {
      res.status(404).json({ error: 'Post not found' });
      return;
    }
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch post' });
  }
};

export const createPost = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, slug, content, coverImage, published } = req.body;
    const authorId = (req as any).user?.userId;

    // Check if super admin
    if ((req as any).user?.role !== 'SUPER_ADMIN') {
      res.status(403).json({ error: 'Access denied.' });
      return;
    }

    const post = await prisma.post.create({
      data: { title, slug, content, coverImage, published, authorId }
    });
    
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create post' });
  }
};
