import Razorpay from 'razorpay';

// Using provided keys with environment variable fallbacks
const key_id = process.env.RAZORPAY_KEY_ID || 'rzp_test_StxqxQEr6lQgEy';
const key_secret = process.env.RAZORPAY_KEY_SECRET || 'z737u15LcCi2UC2dlAn7waMh';

export const razorpay = new Razorpay({
  key_id,
  key_secret,
});
