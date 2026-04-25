import { Module } from '@nestjs/common';
import { ConciergeController } from './controllers/concierge.controller';

@Module({
  controllers: [ConciergeController],
})
export class ConciergeModule {}
