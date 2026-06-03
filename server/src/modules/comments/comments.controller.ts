import { Controller, Get, Post, Delete, Body, Param, Query, Req } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { Request } from 'express';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  // 获取信件的评论列表
  @Get('letter/:letterId')
  async getComments(@Param('letterId') letterId: string) {
    console.log('[GET /api/comments/letter/:letterId] 获取评论列表, letterId:', letterId);
    const result = await this.commentsService.findByLetterId(letterId);
    return { code: 0, msg: 'success', data: result };
  }

  // 创建评论
  @Post()
  async create(@Body() body: { letter_id: string; content: string }, @Req() req: Request) {
    const userId = req.headers['x-user-id'] as string || 'anonymous';
    console.log('[POST /api/comments] 创建评论, letter_id:', body.letter_id, 'content:', body.content);
    const result = await this.commentsService.create(body.letter_id, body.content, userId);
    return { code: 0, msg: 'success', data: result };
  }

  // 删除评论
  @Delete(':id')
  async remove(@Param('id') id: string, @Req() req: Request) {
    const userId = req.headers['x-user-id'] as string || 'anonymous';
    console.log('[DELETE /api/comments/:id] 删除评论, id:', id);
    await this.commentsService.remove(id, userId);
    return { code: 0, msg: 'success', data: null };
  }
}
