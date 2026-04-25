import { Module } from '@nestjs/common';
import { CheckoutService } from './services/checkout.service';
import { TaxService } from './services/tax.service';
import { CheckoutController } from './checkout.controller';
import { CatalogModule } from '../catalog/catalog.module';

@Module({
  imports: [CatalogModule],
  providers: [CheckoutService, TaxService],
  controllers: [CheckoutController],
  exports: [CheckoutService],
})
export class CheckoutModule {}
