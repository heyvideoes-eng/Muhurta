import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AIPrompt } from './entities/ai-prompt.entity';
import { AIService } from './services/ai.service';
import { AIController } from './controllers/ai.controller';

@Module({
  imports: [TypeOrmModule.forFeature([AIPrompt])],
  providers: [AIService],
  controllers: [AIController],
  exports: [AIService],
})
export class AIModule {}
