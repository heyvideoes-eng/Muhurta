import { Injectable } from '@nestjs/common';

@Injectable()
export class GiftService {
  async processGiftMessage(orderId: string, message: string, senderName: string) {
    // Logic to store gift message against an order
    console.log(`Processing Gift Message for Order ${orderId}: From ${senderName}: ${message}`);
    return { success: true, message: 'Gift message saved' };
  }

  async getActiveGiftOptions() {
    // In production, fetch from GiftOption repository
    return [
      { name: 'Complimentary Muhurat Box', price: 0 },
      { name: 'Luxury Velvet Keepsake Box', price: 499 },
    ];
  }
}
