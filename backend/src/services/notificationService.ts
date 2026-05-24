import nodemailer from 'nodemailer';
import twilio from 'twilio';
import prisma from '../prisma';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

export const notificationService = {
  sendEmail: async (to: string, subject: string, html: string) => {
    try {
      if (!process.env.SMTP_USER) {
        console.log(`[Mock Email] To: ${to} | Subject: ${subject}`);
        return;
      }
      await transporter.sendMail({
        from: `"Business Portal" <${process.env.SMTP_USER}>`,
        to,
        subject,
        html,
      });
    } catch (error) {
      console.error('Error sending email:', error);
    }
  },

  sendSMS: async (to: string, body: string) => {
    try {
      if (!process.env.TWILIO_ACCOUNT_SID) {
        console.log(`[Mock SMS] To: ${to} | Body: ${body}`);
        return;
      }
      await twilioClient.messages.create({
        body,
        from: process.env.TWILIO_PHONE_NUMBER,
        to,
      });
    } catch (error) {
      console.error('Error sending SMS:', error);
    }
  },

  createInAppNotification: async (userId: string, title: string, message: string, type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR' = 'INFO') => {
    try {
      return await prisma.notification.create({
        data: {
          userId,
          title,
          message,
          type,
        },
      });
    } catch (error) {
      console.error('Error creating in-app notification:', error);
    }
  }
};
