import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { CMSService } from '../services/cms.service';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { UserRole } from '../../users/entities/user.entity';

@Controller('cms')
export class CMSController {
  constructor(private readonly cmsService: CMSService) {}

  @Get('homepage')
  async getHomepage() {
    return this.cmsService.getHomepageData();
  }
}

@Controller('admin/cms')
@UseGuards(RolesGuard)
export class AdminCMSController {
  constructor(private readonly cmsService: CMSService) {}

  @Post('editorial')
  async createStory(@Body() storyData: any) {
    return this.cmsService.createEditorial(storyData);
  }
}
