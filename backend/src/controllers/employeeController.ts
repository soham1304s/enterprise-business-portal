import { Request, Response } from 'express';
import prisma from '../prisma';

export const getEmployees = async (req: Request, res: Response): Promise<void> => {
  try {
    const employees = await prisma.employee.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json(employees);
  } catch (error) {
    console.error('Error fetching employees:', error);
    res.status(500).json({ error: 'Failed to fetch employees' });
  }
};

export const getEmployeeStats = async (req: Request, res: Response): Promise<void> => {
  try {
    const totalEmployees = await prisma.employee.count();
    const activeEmployees = await prisma.employee.count({
      where: { status: 'Active' }
    });

    const departmentDistribution = await prisma.employee.groupBy({
      by: ['department'],
      _count: { department: true }
    });

    res.status(200).json({
      totalEmployees,
      activeEmployees,
      departmentDistribution: departmentDistribution.map(d => ({
        name: d.department,
        value: d._count.department
      }))
    });
  } catch (error) {
    console.error('Error fetching employee stats:', error);
    res.status(500).json({ error: 'Failed to fetch employee stats' });
  }
};

export const createEmployee = async (req: Request, res: Response): Promise<void> => {
  try {
    const { employeeId, firstName, lastName, email, phone, type, department, status } = req.body;
    
    const employee = await prisma.employee.create({
      data: {
        employeeId,
        firstName,
        lastName,
        email,
        phone,
        type: type || 'Full Time',
        department,
        status: status || 'Active'
      }
    });
    res.status(201).json(employee);
  } catch (error) {
    console.error('Error creating employee:', error);
    res.status(500).json({ error: 'Failed to create employee' });
  }
};

export const deleteEmployee = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    await prisma.employee.delete({ where: { id } });
    res.status(200).json({ message: 'Employee deleted successfully' });
  } catch (error) {
    console.error('Error deleting employee:', error);
    res.status(500).json({ error: 'Failed to delete employee' });
  }
};

export const getProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.userId || (req as any).user?.id; // From auth middleware
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    // Find employee linked to this user
    let employee = await prisma.employee.findUnique({ where: { userId } });
    
    if (!employee) {
      const user = await prisma.user.findUnique({ where: { id: userId } });
      if (user) {
        // Check if an employee record already exists with this email but without a userId link
        employee = await prisma.employee.findUnique({ where: { email: user.email } });
        
        if (employee) {
          // Link the user to this existing employee record
          employee = await prisma.employee.update({
            where: { id: employee.id },
            data: { userId: user.id }
          });
        } else {
          employee = await prisma.employee.create({
            data: {
              userId: user.id,
              employeeId: `EMP-${user.id.substring(0,6).toUpperCase()}`,
              firstName: user.firstName,
              lastName: user.lastName,
              email: user.email,
              department: 'N/A',
              type: 'Not provided',
              status: 'Active'
            }
          });
        }
      } else {
        res.status(404).json({ error: 'User not found' });
        return;
      }
    }
    
    res.status(200).json(employee);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

export const updateProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    const updateData = req.body;
    
    const updatedEmployee = await prisma.employee.update({
      where: { id },
      data: updateData
    });
    
    res.status(200).json(updatedEmployee);
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

export const getOrgChart = async (req: Request, res: Response): Promise<void> => {
  try {
    const employees = await prisma.employee.findMany({
      select: {
        id: true,
        firstName: true,
        lastName: true,
        designation: true,
        department: true,
        avatarUrl: true,
        managerId: true
      }
    });
    
    // We can either structure it as a tree here or send the flat array and let the frontend do it
    // Sending flat array is usually better for flexibility
    res.status(200).json(employees);
  } catch (error) {
    console.error('Error fetching org chart:', error);
    res.status(500).json({ error: 'Failed to fetch org chart' });
  }
};
