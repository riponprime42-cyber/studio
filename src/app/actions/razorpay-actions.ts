
'use server';

import { razorpay as razorpayInstance } from '@/lib/razorpay';

export async function createUpgradeOrder(plan: 'pro' | 'max') {
  try {
    const amounts = {
      pro: 2500, // $25.00
      max: 10000, // $100.00
    };

    const amount = amounts[plan];
    
    if (!amount) {
      throw new Error('Invalid plan selected');
    }

    const options = {
      amount: amount * 100, // Razorpay expects amount in smallest currency unit (paise/cents)
      currency: 'INR',
      receipt: `receipt_${plan}_${Date.now()}`,
    };

    const order = await razorpayInstance.orders.create(options);
    return {
      id: order.id,
      amount: order.amount,
      currency: order.currency,
    };
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    throw new Error('Failed to create payment order');
  }
}
