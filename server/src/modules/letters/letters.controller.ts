import { Controller, Get, Post, Put, Delete, Body, Param, Query, Req } from '@nestjs/common';
import { LettersService } from './letters.service';
import { Request } from 'express';

@Controller('letters')
export class LettersController {
  constructor(private readonly lettersService: LettersService) {}

  // 创建信件
  @Post()
  async create(@Body() body: any, @Req() req: Request) {
    console.log('[POST /api/letters] 创建信件请求:', body);
    const userId = req.headers['x-user-id'] as string || 'anonymous';
    const result = await this.lettersService.create(body, userId);
    return { code: 0, msg: 'success', data: result };
  }

  // 获取信件列表（我的信箱）
  @Get('my')
  async getMyLetters(@Req() req: Request, @Query('type') type?: string) {
    const userId = req.headers['x-user-id'] as string || 'anonymous';
    console.log('[GET /api/letters/my] 获取我的信件, userId:', userId, 'type:', type);
    const result = await this.lettersService.findByUserId(userId, type);
    return { code: 0, msg: 'success', data: result };
  }

  // 获取公开墙信件列表
  @Get('public')
  async getPublicLetters(@Query('type') type?: string, @Query('page') page?: string, @Query('pageSize') pageSize?: string) {
    console.log('[GET /api/letters/public] 获取公开墙信件, type:', type);
    const result = await this.lettersService.findPublic(type, parseInt(page || '1'), parseInt(pageSize || '20'));
    return { code: 0, msg: 'success', data: result };
  }

  // 获取单封信件详情
  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const userId = req.headers['x-user-id'] as string || 'anonymous';
    console.log('[GET /api/letters/:id] 获取信件详情, id:', id);
    const result = await this.lettersService.findById(id, userId);
    return { code: 0, msg: 'success', data: result };
  }

  // 更新信件
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any, @Req() req: Request) {
    const userId = req.headers['x-user-id'] as string || 'anonymous';
    console.log('[PUT /api/letters/:id] 更新信件, id:', id, 'body:', body);
    const result = await this.lettersService.update(id, body, userId);
    return { code: 0, msg: 'success', data: result };
  }

  // 删除信件
  @Delete(':id')
  async remove(@Param('id') id: string, @Req() req: Request) {
    const userId = req.headers['x-user-id'] as string || 'anonymous';
    console.log('[DELETE /api/letters/:id] 删除信件, id:', id);
    await this.lettersService.remove(id, userId);
    return { code: 0, msg: 'success', data: null };
  }

  // 更新释怀状态
  @Put(':id/healing-status')
  async updateHealingStatus(@Param('id') id: string, @Body() body: { status: string }, @Req() req: Request) {
    const userId = req.headers['x-user-id'] as string || 'anonymous';
    console.log('[PUT /api/letters/:id/healing-status] 更新释怀状态, id:', id, 'status:', body.status);
    const result = await this.lettersService.updateHealingStatus(id, body.status, userId);
    return { code: 0, msg: 'success', data: result };
  }
}
