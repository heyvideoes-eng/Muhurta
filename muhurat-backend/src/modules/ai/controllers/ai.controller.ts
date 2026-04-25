import { Controller, Post, Get, Body, UseGuards } from '@nestjs/common';
import { AIService } from '../services/ai.service';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { UserRole } from '../../users/entities/user.entity';

@Controller('admin/ai')
@UseGuards(RolesGuard)
export class AIController {
  constructor(private readonly aiService: AIService) {}

  @Post('generate-prompt')
  async generatePrompt(@Body('imageUrl') imageUrl: string, @Body('modifiers') modifiers: string[]) {
    const prompt = await this.aiService.generateJewelleryPrompt(imageUrl, modifiers);
    return { prompt };
  }

  @Post('library')
  async saveToLibrary(@Body() promptData: any) {
    return this.aiService.saveToLibrary(promptData);
  }

  @Get('library')
  async getLibrary() {
    return this.aiService.getLibrary();
  }
}
