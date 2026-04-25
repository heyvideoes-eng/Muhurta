import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { AIPrompt } from '../entities/ai-prompt.entity';
import Anthropic from '@anthropic-ai/sdk';

@Injectable()
export class AIService {
  private anthropic: Anthropic;

  constructor(
    @InjectRepository(AIPrompt)
    private promptRepository: Repository<AIPrompt>,
    private configService: ConfigService,
  ) {
    const apiKey = this.configService.get<string>('ANTHROPIC_API_KEY');
    if (apiKey) {
      this.anthropic = new Anthropic({ apiKey });
    }
  }

  async generateJewelleryPrompt(imageUrl: string, styleModifiers: string[] = []): Promise<string> {
    if (!this.anthropic) {
      // Fallback: Conceptual simulation of Claude Vision processing
      return `Professional close-up of a handcrafted antique Jadau necklace, matte old gold finish, intricate kundan setting with uncut rubies and emerald drops. High-fidelity textures, soft amber studio lighting, neutral beige velvet background, 8k resolution, cinematic luxury photography style. ${styleModifiers.join(', ')}`;
    }

    try {
      const response = await this.anthropic.messages.create({
        model: "claude-3-5-sonnet-20240620",
        max_tokens: 1000,
        messages: [{
          role: "user",
          content: [
            {
              type: "text",
              text: `Generate a highly detailed professional photography prompt for this jewellery image. Style modifiers: ${styleModifiers.join(', ')}. Focus on luxury, heritage, and intricate details.`
            },
            {
              type: "image",
              source: {
                type: "base64",
                media_type: "image/jpeg",
                data: imageUrl, // Expecting base64 or URL logic here
              }
            }
          ]
        }]
      });

      // Extract text content safely
      const content = response.content[0];
      return content.type === 'text' ? content.text : 'Failed to generate prompt';
    } catch (e) {
      console.error('Anthropic API Error:', e);
      return `Error generating prompt: ${e.message}`;
    }
  }

  async saveToLibrary(promptData: Partial<AIPrompt>): Promise<AIPrompt> {
    const entry = this.promptRepository.create(promptData);
    return this.promptRepository.save(entry);
  }

  async getLibrary(): Promise<AIPrompt[]> {
    return this.promptRepository.find({ order: { created_at: 'DESC' } });
  }
}

