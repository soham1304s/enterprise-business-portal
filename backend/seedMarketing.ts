import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  const analyticsData = [
    { month: 'Jan', year: 2026, visitors: 4000, leads: 240, conversionRate: 6.0 },
    { month: 'Feb', year: 2026, visitors: 3000, leads: 139, conversionRate: 4.6 },
    { month: 'Mar', year: 2026, visitors: 5000, leads: 980, conversionRate: 19.6 },
    { month: 'Apr', year: 2026, visitors: 7080, leads: 390, conversionRate: 5.5 },
    { month: 'May', year: 2026, visitors: 8900, leads: 480, conversionRate: 5.4 },
    { month: 'Jun', year: 2026, visitors: 12390, leads: 880, conversionRate: 7.1 },
  ];
  for (const data of analyticsData) {
    await prisma.marketingAnalytics.create({ data });
  }
  
  await prisma.campaign.create({
    data: { name: 'Summer Sale', platform: 'GOOGLE', status: 'ACTIVE', budget: 5000, spent: 1200, leadsGenerated: 150 }
  });
  console.log('Seeded Marketing Data');
}
main().catch(console.error).finally(() => prisma.$disconnect());
