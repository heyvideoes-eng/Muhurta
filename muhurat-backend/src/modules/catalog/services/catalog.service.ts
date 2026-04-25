import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product, ProductStatus } from '../entities/product.entity';
import { CreateProductDto } from '../dto/create-product.dto';

@Injectable()
export class CatalogService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  async findAll(status = ProductStatus.PUBLISHED): Promise<Product[]> {
    return this.productRepository.find({
      where: { status },
      relations: ['variants'],
      order: { created_at: 'DESC' },
    });
  }

  async findSignatureEdits(): Promise<Product[]> {
    return this.productRepository.find({
      where: { 
        is_signature_edit: true,
        status: ProductStatus.PUBLISHED 
      },
      relations: ['variants'],
    });
  }

  async findBySlug(slug: string): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { slug, status: ProductStatus.PUBLISHED },
      relations: ['variants'],
    });

    if (!product) {
      throw new NotFoundException(`Product with slug ${slug} not found`);
    }

    return product;
  }

  async findById(id: string): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: ['variants'],
    });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const product = this.productRepository.create(createProductDto);
    return this.productRepository.save(product as any);
  }
}
