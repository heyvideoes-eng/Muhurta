import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { CatalogService } from '../services/catalog.service';
import { CreateProductDto } from '../dto/create-product.dto';

@Controller('catalog')
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Get('products')
  async getProducts() {
    return this.catalogService.findAll();
  }

  @Get('products/signature')
  async getSignatureEdits() {
    return this.catalogService.findSignatureEdits();
  }

  @Get('products/:slug')
  async getProductBySlug(@Param('slug') slug: string) {
    return this.catalogService.findBySlug(slug);
  }

  @Get('products/id/:id')
  async getProductById(@Param('id') id: string) {
    return this.catalogService.findById(id);
  }

  @Post('products')
  async createProduct(@Body() createProductDto: CreateProductDto) {
    return this.catalogService.create(createProductDto);
  }
}
