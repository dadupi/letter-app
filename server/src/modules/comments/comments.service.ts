import { Injectable } from '@nestjs/common';
import { getSupabaseClient } from '../../storage/supabase-client';

@Injectable()
export class CommentsService {
  // 生成匿名代称
  private generateAnonymousName(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 3; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `树洞用户${code}`;
  }

  // 获取信件的评论列表
  async findByLetterId(letterId: string) {
    const supabase = getSupabaseClient();
    
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('letter_id', letterId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('获取评论列表失败:', error);
      throw new Error(`获取评论列表失败: ${error.message}`);
    }

    return data;
  }

  // 创建评论
  async create(letterId: string, content: string, userId: string) {
    const supabase = getSupabaseClient();
    
    const commentData = {
      letter_id: letterId,
      user_id: userId,
      content: content,
      anonymous_name: this.generateAnonymousName(),
    };

    const { data, error } = await supabase
      .from('comments')
      .insert(commentData)
      .select()
      .single();

    if (error) {
      console.error('创建评论失败:', error);
      throw new Error(`创建评论失败: ${error.message}`);
    }

    return data;
  }

  // 删除评论
  async remove(id: string, userId: string) {
    const supabase = getSupabaseClient();
    
    // 先检查权限
    const { data: existing } = await supabase
      .from('comments')
      .select('user_id')
      .eq('id', id)
      .single();

    if (!existing || existing.user_id !== userId) {
      throw new Error('无权限删除此评论');
    }

    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('删除评论失败:', error);
      throw new Error(`删除评论失败: ${error.message}`);
    }
  }
}
