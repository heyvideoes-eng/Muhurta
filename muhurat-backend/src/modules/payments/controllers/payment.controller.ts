import { Controller, Post, Body, Headers, BadRequestException } from '@nestjs/common';
import { PaymentGatewayService } from '../services/payment-gateway.service';

@Controller('payments')
export class PaymentController {
  constructor(
    private gatewayService: PaymentGatewayService,
  ) {}

  @Post('webhook/razorpay')
  async handleRazorpayWebhook(@Body() payload: any, @Headers('x-razorpay-signature') signature: string) {
    const isValid = await this.gatewayService.verifyWebhookSignature(payload, signature);
    if (!isValid) throw new BadRequestException('Invalid signature');

    if (payload.event === 'order.paid') {
      // Logic to update order status...
      console.log('Payment Successful for Order:', payload.payload.order.entity.id);
    }
  }
}
