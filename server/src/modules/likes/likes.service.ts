import { Injectable } from '@nestjs/common';
import { getSupabaseClient } from '../../storage/supabase-client';

@Injectable()
export class LikesService {
  // 获取信件的点赞状态和数量
  async getLikeStatus(letterId: string, userId: string) {
    const supabase = getSupabaseClient();
    
    // 获取点赞总数
    const { count, error: countError } = await supabase
      .from('likes')
      .select('id', { count: 'exact', head: true })
      .eq('letter_id', letterId);

    if (countError) {
      console.error('获取点赞数失败:', countError);
      throw new Error(`获取点赞数失败: ${countError.message}`);
    }

    // 检查当前用户是否已点赞
    const { data: existingLike, error: likeError } = await supabase
      .from('likes')
      .select('id')
      .eq('letter_id', letterId)
      .eq('user_id', userId)
      .maybeSingle();

    if (likeError) {
      console.error('检查点赞状态失败:', likeError);
      throw new Error(`检查点赞状态失败: ${likeError.message}`);
    }

    return {
      count: count || 0,
      is_liked: !!existingLike,
    };
  }

  // 点赞
  async like(letterId: string, userId: string) {
    const supabase = getSupabaseClient();
    
    // 检查是否已点赞
    const { data: existingLike } = await supabase
      .from('likes')
      .select('id')
      .eq('letter_id', letterId)
      .eq('user_id', userId)
      .maybeSingle();

    if (existingLike) {
      // 已点赞，直接返回
      return { liked: true };
    }

    const { error } = await supabase
      .from('likes')
      .insert({
        letter_id: letterId,
        user_id: userId,
      });

    if (error) {
      console.error('点赞失败:', error);
      throw new Error(`点赞失败: ${error.message}`);
    }

    return { liked: true };
  }

  // 取消点赞
  async unlike(letterId: string, userId: string) {
    const supabase = getSupabaseClient();
    
    const { error } = await supabase
      .from('likes')
      .delete()
      .eq('letter_id', letterId)
      .eq('user_id', userId);

    if (error) {
      console.error('取消点赞失败:', error);
      throw new Error(`取消点赞失败: ${error.message}`);
    }
  }
}
