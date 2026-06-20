import { NextResponse } from 'next/server';
import { createRazorpayOrder } from '@/services/razorpay';

export async function POST(request) {
  try {
    const { amount, receipt } = await request.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: 'A valid amount is required' }, { status: 400 });
    }

    const order = await createRazorpayOrder(amount, receipt || `receipt_${Date.now()}`);

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create Razorpay order. Ensure RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET are configured.' },
      { status: 500 }
    );
  }
}
