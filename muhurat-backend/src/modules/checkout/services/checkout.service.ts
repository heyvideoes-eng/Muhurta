import { Injectable, BadRequestException } from '@nestjs/common';
import { TaxService } from './tax.service';

@Injectable()
export class CheckoutService {
  constructor(
    private taxService: TaxService,
  ) {}

  async initiateCheckout(orderData: any) {
    // 1. Calculate Taxes (GST 3% for jewellery in India)
    const gstAmount = await this.taxService.calculateGST(orderData.subtotal);
    
    // 2. Calculate Shipping
    const shippingFee = orderData.totalAmount > 4999 ? 0 : 250;

    return {
      subtotal: orderData.subtotal,
      tax: gstAmount,
      shipping: shippingFee,
      total: orderData.subtotal + gstAmount + shippingFee,
    };
  }
}
