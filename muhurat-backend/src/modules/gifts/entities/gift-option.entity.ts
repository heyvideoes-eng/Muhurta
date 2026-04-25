import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('gift_options')
export class GiftOption {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string; // e.g., "Premium Velvet Box", "Sustainable Jute Wrap"

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  price: number;

  @Column({ nullable: true })
  image_url: string;

  @Column({ default: true })
  is_active: boolean;
}
