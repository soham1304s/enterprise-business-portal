import { Request, Response } from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import prisma from '../prisma';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || ''
});

export const createOrder = async (req: Request, res: Response): Promise<void> => {
  try {
    const { amount, currency = 'USD', receipt } = req.body; // Expecting amount in normal currency, we multiply by 100 for smallest unit

    const options = {
      amount: Math.round(amount * 100), // Razorpay requires amount in smallest currency unit (e.g. cents)
      currency,
      receipt: receipt || `rcpt_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);
    res.status(200).json(order);
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
};

export const verifyPayment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, invoiceId } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
      .update(body.toString())
      .digest('hex');

    const isAuthentic = expectedSignature === razorpay_signature;

    if (isAuthentic) {
      // Payment is successful
      if (invoiceId) {
        // Find invoice to create payment record
        const invoice = await prisma.invoice.findUnique({ where: { id: invoiceId } });
        
        if (invoice) {
          await prisma.$transaction([
            prisma.payment.create({
              data: {
                invoiceId,
                amount: invoice.amount,
                method: 'RAZORPAY',
                transactionId: razorpay_payment_id,
                status: 'SUCCESS'
              }
            }),
            prisma.invoice.update({
              where: { id: invoiceId },
              data: { status: 'PAID' }
            })
          ]);
        }
      }
      
      res.status(200).json({ success: true, message: 'Payment verified successfully' });
    } else {
      res.status(400).json({ success: false, error: 'Invalid signature' });
    }
  } catch (error) {
    console.error('Error verifying payment:', error);
    res.status(500).json({ error: 'Failed to verify payment' });
  }
};
