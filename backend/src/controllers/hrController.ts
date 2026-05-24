import { Request, Response } from 'express';
import prisma from '../prisma';

// Public Route
export const getJobs = async (req: Request, res: Response): Promise<void> => {
  try {
    const jobs = await prisma.job.findMany({
      where: { status: 'OPEN' },
      orderBy: { createdAt: 'desc' },
      include: {
        employer: {
          select: { company: true, firstName: true, lastName: true }
        },
        _count: {
          select: { applications: true }
        }
      }
    });
    res.status(200).json(jobs);
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
};

export const getJobById = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    const job = await prisma.job.findUnique({
      where: { id },
      include: {
        employer: {
          select: { company: true, firstName: true, lastName: true }
        }
      }
    });
    
    if (!job) {
      res.status(404).json({ error: 'Job not found' });
      return;
    }
    res.status(200).json(job);
  } catch (error) {
    console.error('Error fetching job details:', error);
    res.status(500).json({ error: 'Failed to fetch job details' });
  }
};

// Protected Routes (HR/Employer)
export const createJob = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, department, location, salary, type, employerId } = req.body;
    
    const newJob = await prisma.job.create({
      data: {
        title,
        description,
        department,
        location,
        salary,
        type,
        employerId
      }
    });
    
    res.status(201).json(newJob);
  } catch (error) {
    console.error('Error creating job:', error);
    res.status(500).json({ error: 'Failed to create job' });
  }
};

// Protected Route (Job Seeker)
export const applyToJob = async (req: Request, res: Response): Promise<void> => {
  try {
    const jobId = req.params.jobId as string;
    const { userId } = req.body;
    
    let resumeUrl = 'https://example.com/resume.pdf'; // Fallback
    
    if (req.file && req.file.path) {
      resumeUrl = req.file.path; // Cloudinary URL
    }

    const application = await prisma.application.create({
      data: {
        jobId,
        userId,
        resumeUrl
      }
    });

    res.status(201).json({ message: 'Application submitted successfully', application });
  } catch (error) {
    console.error('Error submitting application:', error);
    res.status(500).json({ error: 'Failed to submit application' });
  }
};

export const getJobApplications = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    const applications = await prisma.application.findMany({
      where: { jobId: id },
      include: {
        user: { select: { firstName: true, lastName: true, email: true, phone: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
    
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch job applications' });
  }
};

export const getTalentPool = async (req: Request, res: Response): Promise<void> => {
  try {
    const applications = await prisma.application.findMany({
      include: {
        user: { select: { id: true, firstName: true, lastName: true, email: true, phone: true } },
        job: { select: { id: true, title: true, department: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
    
    res.status(200).json(applications);
  } catch (error) {
    console.error('Error fetching talent pool:', error);
    res.status(500).json({ error: 'Failed to fetch talent pool' });
  }
};
