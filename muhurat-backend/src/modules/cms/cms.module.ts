import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Editorial } from './entities/editorial.entity';
import { Banner } from './entities/banner.entity';
import { CMSService } from './services/cms.service';
import { CMSController } from './controllers/cms.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Editorial, Banner])],
  providers: [CMSService],
  controllers: [CMSController],
  exports: [CMSService],
})
export class CMSModule {}
