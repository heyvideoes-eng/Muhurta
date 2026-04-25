import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Heritage Concierge')
@Controller('concierge')
export class ConciergeController {
  @Post('whatsapp-enquiry')
  @ApiOperation({ summary: 'Generate a stylized WhatsApp enquiry link' })
  async generateWhatsAppLink(@Body() data: { productName: string, productUrl: string, enquiryType: 'customization' | 'size' | 'details' }) {
    const brandPhone = '+91XXXXXXXXXX';
    const message = `🔱 Namaste Muhurat Stylist! I am captivated by the "${data.productName}" and would like to discuss ${data.enquiryType}. Link: ${data.productUrl}`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappLink = `https://wa.me/${brandPhone}?text=${encodedMessage}`;
    
    return {
      whatsapp_link: whatsappLink,
      status: 'redirect_ready'
    };
  }

  @Post('ai-consultation')
  @ApiOperation({ summary: 'AI-driven heritage style consultation' })
  async aiConsultation(@Body() data: { occasion: string; skinTone: string; stylePreference: string }) {
    // Simulated AI Response based on brand ethos
    const recommendation = `Based on your ${data.occasion} and preference for ${data.stylePreference}, we recommend our "Nakshi Heritage" collection. The warm gold tones will perfectly complement your ${data.skinTone} palette.`;
    
    return {
      recommendation,
      suggested_collections: ['Nakshi', 'Victorian', 'Jadau'],
      consultant_assigned: 'Aishwarya (AI Lead)',
    };
  }
}

