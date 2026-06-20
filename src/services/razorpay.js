import Razorpay from 'razorpay';
import crypto from 'crypto';

let razorpayInstance = null;

function getRazorpayInstance() {
  if (!razorpayInstance) {
    razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  }
  return razorpayInstance;
}

/**
 * Create a Razorpay order. Call this from /api/checkout/create-order.
 * @param {number} amount - Amount in INR (will be converted to paise)
 * @param {string} receipt - Your internal order/receipt ID
 */
export async function createRazorpayOrder(amount, receipt) {
  const instance = getRazorpayInstance();
  return instance.orders.create({
    amount: Math.round(amount * 100), // Razorpay expects amount in paise
    currency: 'INR',
    receipt,
    payment_capture: 1,
  });
}

/**
 * Verify the payment signature returned by Razorpay checkout after a successful payment.
 * Call this from /api/checkout/verify before marking an order as paid.
 */
export function verifyRazorpaySignature({ razorpay_order_id, razorpay_payment_id, razorpay_signature }) {
  const body = `${razorpay_order_id}|${razorpay_payment_id}`;
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest('hex');

  return expectedSignature === razorpay_signature;
}

export default getRazorpayInstance;
