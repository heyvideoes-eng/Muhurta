import { Controller, Post, Get, Body, Param, Delete } from '@nestjs/common';
import { CheckoutService } from './services/checkout.service';
import { CatalogService } from '../catalog/services/catalog.service';

@Controller('checkout')
export class CheckoutController {
  constructor(
    private readonly checkoutService: CheckoutService,
    private readonly catalogService: CatalogService,
  ) {}

  @Post('cart/add')
  async addToCart(@Body() cartData: { productId: string; quantity: number }) {
    console.log(`🛒 Backend Received: Adding Product ${cartData.productId} to cart`);
    
    try {
      // In a real app, we'd find by ID, but our catalog uses slug for public lookup
      // For this demo, we'll return a representative object if found
      const products = await this.catalogService.findAll();
      const product = products.find(p => p.id === cartData.productId);
      
      return { 
        success: true, 
        message: 'Piece added to your selection',
        item: product || cartData 
      };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  @Post('initiate')
  async initiateCheckout(@Body() orderData: any) {
    return this.checkoutService.initiateCheckout(orderData);
  }
}
