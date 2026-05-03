import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

const NOTCH_PAY_HASH_KEY = process.env.NOTCH_PAY_HASH_KEY || '';

interface NotchPayWebhook {
  event: string;
  data: {
    transaction_id?: string;
    reference?: string;
    status?: string;
    amount?: number;
    currency?: string;
    [key: string]: any;
  };
}

// Constant-time string comparison to prevent timing attacks
function constantTimeCompare(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

export async function POST(req: NextRequest) {
  try {
    // Get the signature from headers
    const signature = req.headers.get('x-notch-pay-signature');
    if (!signature) {
      console.warn('[v0] Webhook: Missing signature header');
      return NextResponse.json(
        { error: 'Missing signature' },
        { status: 401 }
      );
    }

    // Get raw body for signature verification
    const body = await req.text();

    // Verify signature using HMAC SHA-256
    const expectedSignature = crypto
      .createHmac('sha256', NOTCH_PAY_HASH_KEY)
      .update(body)
      .digest('hex');

    if (!constantTimeCompare(signature, expectedSignature)) {
      console.warn('[v0] Webhook: Invalid signature');
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      );
    }

    // Parse the webhook data
    const webhook: NotchPayWebhook = JSON.parse(body);
    console.log('[v0] Webhook received:', webhook.event, webhook.data);

    // Handle payment confirmation
    if (webhook.event === 'payment.confirmed' || webhook.event === 'transaction.success') {
      const { reference, transaction_id, status } = webhook.data;
      console.log('[v0] Payment confirmed:', { reference, transaction_id, status });
      // Here you would update your database to mark the order as paid
    }

    // Handle payment failures
    if (webhook.event === 'payment.failed' || webhook.event === 'transaction.failed') {
      const { reference, transaction_id } = webhook.data;
      console.log('[v0] Payment failed:', { reference, transaction_id });
      // Here you would update your database to mark the order as failed
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[v0] Webhook error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
