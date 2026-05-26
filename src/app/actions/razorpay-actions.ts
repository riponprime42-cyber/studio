
'use server';

import { razorpay } from '@/lib/utils';
import { razorpay as razorpayInstance } from '@/lib/razorpay';

export async function createUpgradeOrder() {
  try {
    const amount = 2900; // $29.00 in cents or INR paise (depending on account config)
    const options = {
      amount: amount * 100, // Razorpay expects amount in smallest currency unit
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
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
