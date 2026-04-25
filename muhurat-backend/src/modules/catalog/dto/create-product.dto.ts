import { IsString, IsNotEmpty, IsBoolean, IsArray, IsOptional, IsEnum, IsObject } from 'class-validator';
import { ProductStatus } from '../entities/product.entity';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsNotEmpty()
  price: number;

  @IsString()
  @IsNotEmpty()
  category: string;

  @IsString()
  @IsOptional()
  image_url?: string;

  @IsString()
  @IsOptional()
  purity?: string;

  @IsOptional()
  metal_weight_gm?: number;

  @IsObject()
  @IsOptional()
  material_info?: {
    karat: string;
    base_metal: string;
    finish: string;
  };

  @IsBoolean()
  @IsOptional()
  is_signature_edit?: boolean;

  @IsArray()
  @IsOptional()
  tags?: string[];

  @IsEnum(ProductStatus)
  @IsOptional()
  status?: ProductStatus;
}
