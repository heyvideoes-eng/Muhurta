import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('ai_prompts')
export class AIPrompt {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  name: string;

  @Column('text')
  prompt_text: string;

  @Column('simple-array', { nullable: true })
  style_tags: string[];

  @Column({ nullable: true })
  source_image_url: string;

  @ManyToOne(() => User)
  created_by: User;

  @CreateDateColumn()
  created_at: Date;
}
