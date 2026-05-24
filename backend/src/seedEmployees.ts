import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const employees = [
    {
      employeeId: 'NJ002',
      firstName: 'Riya',
      lastName: 'Nagar',
      email: 'riya@nexusjobs.in',
      phone: '+91 9876543210',
      type: 'Full Time',
      department: 'Human Resource',
      status: 'Active'
    },
    {
      employeeId: 'NJ001',
      firstName: 'Ruchika',
      lastName: 'Gupta',
      email: 'info@nexusjobs.in',
      phone: '+91 9876543211',
      type: 'N/A',
      department: 'N/A',
      status: 'Active'
    }
  ];

  for (const data of employees) {
    const existing = await prisma.employee.findUnique({ where: { employeeId: data.employeeId }});
    if (!existing) {
      await prisma.employee.create({ data });
    }
  }
  
  console.log('Seeded Employee Data');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
