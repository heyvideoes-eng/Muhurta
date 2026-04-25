import { Entity, Column, PrimaryGeneratedColumn, OneToMany, CreateDateColumn } from 'typeorm';
import { ProductVariant } from './product-variant.entity';

export enum ProductStatus {
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  ARCHIVED = 'ARCHIVED',
}

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  slug: string;

  @Column('text')
  description: string;

  @Column('simple-json', { nullable: true })
  material_info: {
    karat: string;
    base_metal: string;
    finish: string; // e.g., "Matte Old Gold", "Antique Bronze"
  };

  @Column('simple-json', { nullable: true })
  stone_info: Array<{
    type: string;
    color: string;
    cut: string;
    carat?: number;
    clarity?: string;
  }>;

  @Column({ nullable: true })
  purity: string; // e.g., "22K Gold"

  @Column('float', { nullable: true })
  metal_weight_gm: number;

  @Column({ nullable: true })
  certificate_url: string;

  @Column({ nullable: true })
  hallmark_id: string;

  @Column({ default: 0 })
  crafting_days: number; // 0 means In-Stock, >0 means Made-to-Order

  @Column({ default: false })
  is_signature_edit: boolean;

  @Column('simple-array', { nullable: true })
  tags: string[];

  @Column({
    type: 'simple-enum',
    enum: ProductStatus,
    default: ProductStatus.DRAFT,
  })
  status: ProductStatus;

  @OneToMany(() => ProductVariant, (variant) => variant.product)
  variants: ProductVariant[];

  @CreateDateColumn()
  created_at: Date;
}
