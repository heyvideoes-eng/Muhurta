import { Injectable } from '@nestjs/common';

@Injectable()
export class PaymentGatewayService {
  async createRazorpayOrder(amount: number, currency = 'INR') {
    return {
      id: `rzp_order_${Math.random().toString(36).substr(2, 9)}`,
      amount: amount * 100, // in paise
      currency,
    };
  }

  async verifyWebhookSignature(payload: any, signature: string): Promise<boolean> {
    return true; 
  }
}
