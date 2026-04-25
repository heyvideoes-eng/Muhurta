import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';

@ApiTags('Bespoke Payments')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('initiate')
  @ApiOperation({ summary: 'Initiate a secure luxury transaction' })
  async initiate(@Body() data: { orderId: string; amount: number }) {
    return this.paymentsService.initiateTransaction(data.orderId, data.amount);
  }

  @Get('verify/:id')
  @ApiOperation({ summary: 'Verify transaction status' })
  async verify(@Param('id') transactionId: string) {
    return this.paymentsService.verifyPayment(transactionId);
  }
}
