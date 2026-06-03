import { Controller, Get, Post, Delete, Param, Req } from '@nestjs/common';
import { LikesService } from './likes.service';
import { Request } from 'express';

@Controller('likes')
export class LikesController {
  constructor(private readonly likesService: LikesService) {}

  // 获取信件的点赞状态和数量
  @Get('letter/:letterId')
  async getLikes(@Param('letterId') letterId: string, @Req() req: Request) {
    const userId = req.headers['x-user-id'] as string || 'anonymous';
    console.log('[GET /api/likes/letter/:letterId] 获取点赞状态, letterId:', letterId);
    const result = await this.likesService.getLikeStatus(letterId, userId);
    return { code: 0, msg: 'success', data: result };
  }

  // 点赞
  @Post('letter/:letterId')
  async like(@Param('letterId') letterId: string, @Req() req: Request) {
    const userId = req.headers['x-user-id'] as string || 'anonymous';
    console.log('[POST /api/likes/letter/:letterId] 点赞, letterId:', letterId);
    const result = await this.likesService.like(letterId, userId);
    return { code: 0, msg: 'success', data: result };
  }

  // 取消点赞
  @Delete('letter/:letterId')
  async unlike(@Param('letterId') letterId: string, @Req() req: Request) {
    const userId = req.headers['x-user-id'] as string || 'anonymous';
    console.log('[DELETE /api/likes/letter/:letterId] 取消点赞, letterId:', letterId);
    await this.likesService.unlike(letterId, userId);
    return { code: 0, msg: 'success', data: null };
  }
}
