import { Injectable, Logger } from '@nestjs/common';

export enum PaymentStatus {
  PENDING = 'pending',
  SUCCESS = 'success',
  FAILED = 'failed',
}

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);

  async initiateTransaction(orderId: string, amount: number) {
    this.logger.log(`💳 Initiating transaction for order ${orderId} | Amount: ₹${amount}`);
    
    // Simulate gateway response
    return {
      transactionId: `TXN_${Math.random().toString(36).substring(7).toUpperCase()}`,
      gateway: 'Razorpay',
      amount,
      currency: 'INR',
      status: PaymentStatus.PENDING,
      paymentUrl: `https://api.muhurat.com/pay/${orderId}`,
    };
  }

  async verifyPayment(transactionId: string) {
    this.logger.log(`🔍 Verifying payment for ${transactionId}`);
    // 90% success rate for simulation
    const isSuccess = Math.random() > 0.1;
    
    return {
      transactionId,
      status: isSuccess ? PaymentStatus.SUCCESS : PaymentStatus.FAILED,
      timestamp: new Date(),
    };
  }
}
