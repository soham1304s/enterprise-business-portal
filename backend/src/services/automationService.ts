import cron from 'node-cron';
import prisma from '../prisma';
import { notificationService } from './notificationService';

export const startAutomationEngine = () => {
  console.log('[Automation] Initializing background CRON workflows...');

  // 1. CRM Decay Automation: Runs every day at 00:00 (Midnight)
  cron.schedule('0 0 * * *', async () => {
    console.log('[Automation] Running CRM Lead decay scan...');
    try {
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

      // Find NEW leads that haven't been contacted in 7 days
      const staleLeads = await prisma.lead.findMany({
        where: {
          status: 'NEW',
          updatedAt: { lte: sevenDaysAgo },
          assignedTo: { not: null }
        }
      });

      for (const lead of staleLeads) {
        if (lead.assignedTo) {
          await notificationService.createInAppNotification(
            lead.assignedTo,
            `Stale Lead Warning: ${lead.name}`,
            `This lead has been sitting in NEW status for over 7 days. Follow up immediately.`,
            'WARNING'
          );
        }
      }
      console.log(`[Automation] Flagged ${staleLeads.length} stale leads.`);
    } catch (error) {
      console.error('[Automation] Error in CRM scan:', error);
    }
  });

  // 2. Invoice Follow-up Automation: Runs every day at 08:00 AM
  cron.schedule('0 8 * * *', async () => {
    console.log('[Automation] Running Invoice Follow-up scan...');
    try {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);

      // Find PENDING invoices due tomorrow
      const dueInvoices = await prisma.invoice.findMany({
        where: {
          status: 'PENDING',
          dueDate: {
            gte: new Date(new Date().setHours(0,0,0,0)),
            lte: tomorrow
          }
        },
        include: { user: true }
      });

      for (const invoice of dueInvoices) {
        // Send In-App notification
        await notificationService.createInAppNotification(
          invoice.userId,
          `Invoice Due Tomorrow`,
          `Your invoice of $${invoice.amount} is due tomorrow. Please submit payment.`,
          'INFO'
        );
        // Simulate email
        if (invoice.user.email) {
          await notificationService.sendEmail(
            invoice.user.email,
            'Action Required: Upcoming Invoice Due',
            `<p>Your invoice of <strong>$${invoice.amount}</strong> is due tomorrow. Please log in to complete your payment.</p>`
          );
        }
      }
      console.log(`[Automation] Processed ${dueInvoices.length} due invoices.`);
    } catch (error) {
      console.error('[Automation] Error in Invoice scan:', error);
    }
  });

  console.log('[Automation] Workflows actively scheduled.');
};
