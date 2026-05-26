'use server';

import { razorpay as razorpayInstance } from '@/lib/razorpay';

export async function createUpgradeOrder(plan: 'pro' | 'max') {
  try {
    const amounts = {
      pro: 2500, // ₹2,500.00 (approx $30)
      max: 10000, // ₹10,000.00 (approx $120)
    };

    const amount = amounts[plan];
    
    if (!amount) {
      throw new Error('Invalid plan selected');
    }

    const options = {
      amount: amount * 100, // Razorpay expects amount in smallest currency unit (paise)
      currency: 'INR',
      receipt: `receipt_${plan}_${Date.now()}`,
    };

    const order = await razorpayInstance.orders.create(options);
    return {
      id: order.id,
      amount: order.amount,
      currency: order.currency,
    };
  } catch (error: any) {
    console.error('Error creating Razorpay order:', error);
    throw new Error(error.message || 'Failed to create payment order');
  }
}
