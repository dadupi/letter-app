import { Injectable } from '@nestjs/common';
import { getSupabaseClient } from '../../storage/supabase-client';
import { LLMClient, Config } from 'coze-coding-dev-sdk';

@Injectable()
export class AiService {
  private client: LLMClient;

  constructor() {
    const config = new Config();
    this.client = new LLMClient(config);
  }

  // AI 优化文字
  async optimizeText(content: string, style: string): Promise<{ optimized_content: string }> {
    const stylePrompts: Record<string, string> = {
      gentle: '婉约风格：用温柔细腻的语言，如春风拂面，让文字充满诗意和柔情',
      passionate: '激昂风格：用热烈有力的语言，充满激情和力量，让文字震撼人心',
      warm: '温暖风格：用温暖治愈的语言，如冬日暖阳，让文字充满温度和希望',
      grateful: '感激风格：用真挚感恩的语言，表达深深的谢意和感动',
      relieved: '释然风格：用平和释然的语言，表达放下和释怀，让文字充满智慧和从容',
      deep: '深沉风格：用深沉内敛的语言，如静水深流，让文字充满哲思和深度',
    };

    const systemPrompt = `你是一位专业的文字编辑，擅长优化书信文字。请按照"${stylePrompts[style] || stylePrompts.warm}"来优化以下文字。

要求：
1. 保持原文的核心意思和情感
2. 优化语言表达，使其更加优美流畅
3. 可以适当增加一些修辞手法，但不要过度
4. 保持书信的私密性和真诚感
5. 直接输出优化后的文字，不要加任何解释`;

    try {
      const messages = [
        { role: 'system' as const, content: systemPrompt },
        { role: 'user' as const, content: content },
      ];

      const response = await this.client.invoke(messages, {
        model: 'doubao-seed-2-0-lite-260215',
        temperature: 0.7,
      });

      return { optimized_content: response.content };
    } catch (error) {
      console.error('AI优化文字失败:', error);
      throw new Error('AI优化文字失败，请稍后重试');
    }
  }

  // AI 视角切换
  async generatePerspective(letterId: string, perspectiveType: string): Promise<{ perspective_content: string }> {
    const supabase = getSupabaseClient();
    
    // 获取信件内容
    const { data: letter, error } = await supabase
      .from('letters')
      .select('content, recipient_type')
      .eq('id', letterId)
      .single();

    if (error || !letter) {
      throw new Error('信件不存在');
    }

    const perspectivePrompts: Record<string, string> = {
      recipient: `你是一个善解人意的心理咨询师。请站在"收信人"的视角，阅读这封信，然后以收信人的身份给出回应。

回应要求：
1. 想象收信人（如${letter.recipient_type === 'ex' ? '前任' : letter.recipient_type === 'parent' ? '父母' : letter.recipient_type === 'self' ? '自己' : letter.recipient_type}）可能的感受
2. 用温柔、理解的语言表达
3. 不要评判，只是理解和共情
4. 给出一些可能的回应和祝福
5. 保持真诚和温暖`,

      bystander: `你是一个冷静客观的旁观者，一个理性的朋友。请站在"旁观者"的视角，分析这封信。

分析要求：
1. 客观分析信中表达的情感和诉求
2. 指出写信人的情感状态
3. 给出理性的建议和看法
4. 帮助写信人看清自己的内心
5. 用温和但清醒的语言`,

      future: `你是5年后的写信人。请站在"未来的自己"的视角，回看这封信。

回看要求：
1. 想象5年后的自己，已经经历了更多的人生
2. 用更成熟、更从容的视角看这封信
3. 给现在的自己一些建议和安慰
4. 表达对未来的希望和祝福
5. 让人感受到时间的力量和成长`,
    };

    const systemPrompt = perspectivePrompts[perspectiveType] || perspectivePrompts.recipient;
    
    try {
      const messages = [
        { role: 'system' as const, content: systemPrompt },
        { role: 'user' as const, content: `这是一封信的内容：\n\n${letter.content}` },
      ];

      const response = await this.client.invoke(messages, {
        model: 'doubao-seed-2-0-lite-260215',
        temperature: 0.7,
      });

      return { perspective_content: response.content };
    } catch (error) {
      console.error('AI视角切换失败:', error);
      throw new Error('AI视角切换失败，请稍后重试');
    }
  }

  // AI 释怀引导
  async healingGuide(letterId: string, step: number, userInput?: string): Promise<{ guide_content: string; next_step?: number }> {
    const supabase = getSupabaseClient();
    
    // 获取信件内容
    const { data: letter, error } = await supabase
      .from('letters')
      .select('content')
      .eq('id', letterId)
      .single();

    if (error || !letter) {
      throw new Error('信件不存在');
    }

    const stepPrompts: Record<number, string> = {
      1: `你是一位温柔的心理咨询师，正在引导用户完成"释怀之旅"的第一步。

信件内容：
${letter.content}

用户输入：
${userInput || '（用户尚未输入）'}

第一步任务是：帮助用户确认"这封信真正想说的是什么"。

请：
1. 温柔地引导用户深入思考信件的核心情感
2. 帮助用户识别内心最真实的诉求
3. 用开放式问题引导用户表达
4. 语言要温暖、包容、不评判`,

      2: `你是一位温柔的心理咨询师，正在引导用户完成"释怀之旅"的第二步。

信件内容：
${letter.content}

用户输入：
${userInput || '（用户尚未输入）'}

第二步任务是：引导用户表达未完成的情绪。

请：
1. 温柔地询问用户还有哪些未表达的情绪
2. 帮助用户识别和命名这些情绪（遗憾、愤怒、不舍、感激等）
3. 引导用户用语言表达出来
4. 语言要温暖、包容、不评判`,

      3: `你是一位温柔的心理咨询师，正在引导用户完成"释怀之旅"的第三步。

信件内容：
${letter.content}

用户输入：
${userInput || '（用户尚未输入）'}

第三步任务是：引导用户选择一个象征性的告别仪式。

请：
1. 介绍三种仪式选项：烧信、封存、放飞
2. 解释每种仪式的象征意义
3. 引导用户选择最适合自己的方式
4. 语言要温暖、有仪式感`,

      4: `你是一位温柔的心理咨询师，正在引导用户完成"释怀之旅"的最后一步。

信件内容：
${letter.content}

用户输入：
${userInput || '（用户尚未输入）'}

第四步任务是：引导用户写一封"给自己的回信"。

请：
1. 引导用户感谢自己完成了这次释怀之旅
2. 帮助用户写下对自己的祝福和承诺
3. 用温暖的语言完成这次旅程
4. 表达对用户未来的祝福`,
    };

    const systemPrompt = stepPrompts[step] || stepPrompts[1];
    
    try {
      const messages = [
        { role: 'system' as const, content: systemPrompt },
        { role: 'user' as const, content: '请开始引导。' },
      ];

      const response = await this.client.invoke(messages, {
        model: 'doubao-seed-2-0-lite-260215',
        temperature: 0.7,
      });

      return { 
        guide_content: response.content,
        next_step: step < 4 ? step + 1 : undefined,
      };
    } catch (error) {
      console.error('AI释怀引导失败:', error);
      throw new Error('AI释怀引导失败，请稍后重试');
    }
  }
}
