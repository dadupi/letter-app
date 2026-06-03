import { Injectable } from '@nestjs/common';
import { getSupabaseClient } from '../../storage/supabase-client';

@Injectable()
export class LettersService {
  // 生成匿名代称
  private generateAnonymousName(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 3; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `树洞用户${code}`;
  }

  // 创建信件
  async create(data: any, userId: string) {
    const supabase = getSupabaseClient();
    
    const letterData = {
      user_id: userId,
      recipient_type: data.recipient_type,
      recipient_custom: data.recipient_custom || null,
      content: data.content,
      images: data.images || [],
      emotion_tags: data.emotion_tags || [],
      is_public: data.is_public || false,
      anonymous_name: data.is_public ? this.generateAnonymousName() : null,
      healing_status: 'pending',
    };

    const { data: result, error } = await supabase
      .from('letters')
      .insert(letterData)
      .select()
      .single();

    if (error) {
      console.error('创建信件失败:', error);
      throw new Error(`创建信件失败: ${error.message}`);
    }

    return result;
  }

  // 获取用户的信件列表
  async findByUserId(userId: string, type?: string) {
    const supabase = getSupabaseClient();
    
    let query = supabase
      .from('letters')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (type && type !== 'all') {
      query = query.eq('recipient_type', type);
    }

    const { data, error } = await query;

    if (error) {
      console.error('获取信件列表失败:', error);
      throw new Error(`获取信件列表失败: ${error.message}`);
    }

    return data;
  }

  // 获取公开墙信件列表
  async findPublic(type?: string, page: number = 1, pageSize: number = 20) {
    const supabase = getSupabaseClient();
    
    const offset = (page - 1) * pageSize;
    
    let query = supabase
      .from('letters')
      .select('id, recipient_type, content, images, emotion_tags, anonymous_name, created_at, is_public')
      .eq('is_public', true)
      .order('created_at', { ascending: false })
      .range(offset, offset + pageSize - 1);

    if (type && type !== 'all') {
      query = query.eq('recipient_type', type);
    }

    const { data, error } = await query;

    if (error) {
      console.error('获取公开墙信件失败:', error);
      throw new Error(`获取公开墙信件失败: ${error.message}`);
    }

    // 获取每封信件的点赞数和评论数
    const lettersWithStats = await Promise.all((data || []).map(async (letter) => {
      const [likesResult, commentsResult] = await Promise.all([
        supabase.from('likes').select('id', { count: 'exact', head: true }).eq('letter_id', letter.id),
        supabase.from('comments').select('id', { count: 'exact', head: true }).eq('letter_id', letter.id),
      ]);
      
      return {
        ...letter,
        likes_count: likesResult.count || 0,
        comments_count: commentsResult.count || 0,
      };
    }));

    return lettersWithStats;
  }

  // 获取单封信件详情
  async findById(id: string, userId: string) {
    const supabase = getSupabaseClient();
    
    const { data, error } = await supabase
      .from('letters')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('获取信件详情失败:', error);
      throw new Error(`获取信件详情失败: ${error.message}`);
    }

    // 如果是公开信件，增加点赞数和评论数
    if (data.is_public) {
      const [likesResult, commentsResult] = await Promise.all([
        supabase.from('likes').select('id', { count: 'exact', head: true }).eq('letter_id', id),
        supabase.from('comments').select('id', { count: 'exact', head: true }).eq('letter_id', id),
      ]);
      
      data.likes_count = likesResult.count || 0;
      data.comments_count = commentsResult.count || 0;
    }

    return data;
  }

  // 更新信件
  async update(id: string, data: any, userId: string) {
    const supabase = getSupabaseClient();
    
    // 先检查权限
    const { data: existing } = await supabase
      .from('letters')
      .select('user_id')
      .eq('id', id)
      .single();

    if (!existing || existing.user_id !== userId) {
      throw new Error('无权限修改此信件');
    }

    const updateData: any = {};
    if (data.content !== undefined) updateData.content = data.content;
    if (data.images !== undefined) updateData.images = data.images;
    if (data.emotion_tags !== undefined) updateData.emotion_tags = data.emotion_tags;
    if (data.recipient_type !== undefined) updateData.recipient_type = data.recipient_type;
    if (data.recipient_custom !== undefined) updateData.recipient_custom = data.recipient_custom;

    const { data: result, error } = await supabase
      .from('letters')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('更新信件失败:', error);
      throw new Error(`更新信件失败: ${error.message}`);
    }

    return result;
  }

  // 删除信件
  async remove(id: string, userId: string) {
    const supabase = getSupabaseClient();
    
    // 先检查权限
    const { data: existing } = await supabase
      .from('letters')
      .select('user_id')
      .eq('id', id)
      .single();

    if (!existing || existing.user_id !== userId) {
      throw new Error('无权限删除此信件');
    }

    const { error } = await supabase
      .from('letters')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('删除信件失败:', error);
      throw new Error(`删除信件失败: ${error.message}`);
    }
  }

  // 更新释怀状态
  async updateHealingStatus(id: string, status: string, userId: string) {
    const supabase = getSupabaseClient();
    
    // 先检查权限
    const { data: existing } = await supabase
      .from('letters')
      .select('user_id')
      .eq('id', id)
      .single();

    if (!existing || existing.user_id !== userId) {
      throw new Error('无权限修改此信件');
    }

    const { data: result, error } = await supabase
      .from('letters')
      .update({ healing_status: status })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('更新释怀状态失败:', error);
      throw new Error(`更新释怀状态失败: ${error.message}`);
    }

    return result;
  }
}
