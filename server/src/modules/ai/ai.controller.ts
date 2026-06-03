import { Controller, Post, Body } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  // AI 优化文字
  @Post('optimize')
  async optimizeText(@Body() body: { content: string; style: string }) {
    console.log('[POST /api/ai/optimize] AI优化文字, style:', body.style);
    const result = await this.aiService.optimizeText(body.content, body.style);
    return { code: 0, msg: 'success', data: result };
  }

  // AI 视角切换
  @Post('perspective')
  async perspective(@Body() body: { letter_id: string; perspective_type: string }) {
    console.log('[POST /api/ai/perspective] AI视角切换, letter_id:', body.letter_id, 'type:', body.perspective_type);
    const result = await this.aiService.generatePerspective(body.letter_id, body.perspective_type);
    return { code: 0, msg: 'success', data: result };
  }

  // AI 释怀引导
  @Post('healing')
  async healing(@Body() body: { letter_id: string; step: number; user_input?: string }) {
    console.log('[POST /api/ai/healing] AI释怀引导, letter_id:', body.letter_id, 'step:', body.step);
    const result = await this.aiService.healingGuide(body.letter_id, body.step, body.user_input);
    return { code: 0, msg: 'success', data: result };
  }
}
