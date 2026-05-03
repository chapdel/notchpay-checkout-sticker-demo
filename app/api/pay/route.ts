import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

const NOTCH_PAY_API_KEY = process.env.NOTCH_PAY_API_KEY;
const NOTCH_PAY_HASH_KEY = process.env.NOTCH_PAY_HASH_KEY;

interface PaymentRequest {
  amount: number;
  email: string;
  phone: string;
  reference: string;
  currency?: string;
  description?: string;
}

export async function POST(req: NextRequest) {
  try {
    if (!NOTCH_PAY_API_KEY) {
      return NextResponse.json(
        { error: 'Missing Notch Pay API key' },
        { status: 500 }
      );
    }

    const body: PaymentRequest = await req.json();

    // Validate input
    if (!body.amount || !body.email || !body.phone || !body.reference) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Prepare payment data ( Notch Pay expects actual amount, not cents)
    const paymentData = {
      amount: Math.round(body.amount),
      email: body.email,
      phone: body.phone,
      reference: body.reference,
      currency: body.currency || 'XAF',
      description: body.description || 'Sticker Purchase',
    };

    // Make request to Notch Pay API
    const response = await fetch('https://api.notchpay.co/payments', {
      method: 'POST',
      headers: {
        'Authorization': NOTCH_PAY_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(paymentData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('[v0] Notch Pay API error:', errorData);
      return NextResponse.json(
        { error: 'Failed to initialize payment' },
        { status: response.status }
      );
    }

    const paymentResult = await response.json();
    console.log('[v0] Payment initialized:', paymentResult);

    return NextResponse.json({
      success: true,
      paymentId: paymentResult.transaction_id || paymentResult.id,
      authorizationUrl: paymentResult.authorization_url || paymentResult.pay_url,
    });
  } catch (error) {
    console.error('[v0] Payment API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
