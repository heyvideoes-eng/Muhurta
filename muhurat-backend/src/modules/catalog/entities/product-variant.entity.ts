import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Product } from './product.entity';

@Entity('product_variants')
export class ProductVariant {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  sku: string;

  @Column({ nullable: true })
  size: string;

  @Column('float', { nullable: true })
  weight_gm: number;

  @Column({ default: 0 })
  inventory_count: number;

  @Column('float', { default: 0 })
  price_adjustment: number;

  @ManyToOne(() => Product, (product) => product.variants)
  product: Product;
}
