import { Injectable } from '@nestjs/common';

@Injectable()
export class TaxService {
  private readonly JEWELLERY_GST_RATE = 0.03; // 3% GST in India

  async calculateGST(amount: number): Promise<number> {
    return Number((amount * this.JEWELLERY_GST_RATE).toFixed(2));
  }
}
