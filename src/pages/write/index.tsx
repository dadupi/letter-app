import { View, Text, ScrollView, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import {
  ArrowLeft, Save, Camera, X, Sparkles, HeartOff, Users, Clock, PawPrint, ShieldOff, Cloud
} from 'lucide-react-taro'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Network } from '@/network'
import './index.css'

// 收信人类型
const recipientTypes = [
  { key: 'ex', label: '前任', icon: HeartOff, desc: '那个曾经最亲近的人' },
  { key: 'parents', label: '父母', icon: Users, desc: '给你生命的人' },
  { key: 'self', label: '自己', icon: Clock, desc: '与自己对话' },
  { key: 'old-friend', label: '故人', icon: Clock, desc: '那些散落的友情' },
  { key: 'pet', label: '宠物', icon: PawPrint, desc: '毛茸茸的家人' },
  { key: 'hurter', label: '伤害者', icon: ShieldOff, desc: '那些伤害过你的人' },
  { key: 'departed', label: '逝者', icon: Cloud, desc: '离开的亲人朋友' },
]

// 情绪标签
const emotionTags = ['感激', '遗憾', '愤怒', '思念', '歉意', '释怀', '祝福', '不舍']

// AI风格
const aiStyles = [
  { key: 'warm', label: '温暖' },
  { key: 'gentle', label: '婉约' },
  { key: 'passionate', label: '激昂' },
  { key: 'grateful', label: '感激' },
  { key: 'relieved', label: '释然' },
  { key: 'deep', label: '深沉' },
]

// 获取收信人颜色
const getRecipientColor = (type: string) => {
  const colors: Record<string, { iconColor: string; bgColor: string }> = {
    ex: { iconColor: '#B8643A', bgColor: 'bg-primary-container' },
    parents: { iconColor: '#6D7B45', bgColor: 'bg-secondary-container' },
    self: { iconColor: '#D4915C', bgColor: 'bg-amber-100' },
    'old-friend': { iconColor: '#B8643A', bgColor: 'bg-primary-container' },
    pet: { iconColor: '#B45309', bgColor: 'bg-amber-100' },
    hurter: { iconColor: '#C75050', bgColor: 'bg-red-100' },
    departed: { iconColor: '#64748B', bgColor: 'bg-slate-100' },
  }
  return colors[type] || { iconColor: '#6B5E4D', bgColor: 'bg-muted' }
}

/**
 * 写信页面
 */
const WritePage = () => {
  const [recipientType, setRecipientType] = useState('')
  const [customRecipient, setCustomRecipient] = useState('')
  const [content, setContent] = useState('')
  const [images, setImages] = useState<string[]>([])
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([])
  const [showAiDialog, setShowAiDialog] = useState(false)
  const [selectedAiStyle, setSelectedAiStyle] = useState('')
  const [charCount, setCharCount] = useState(0)
  const [isAiLoading, setIsAiLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  // 从 URL 参数获取收信人类型
  useEffect(() => {
    const instance = Taro.getCurrentInstance()
    const type = instance.router?.params?.type
    if (type && recipientTypes.find(t => t.key === type)) {
      setRecipientType(type)
    }
  }, [])

  // 更新字数统计
  useEffect(() => {
    setCharCount(content.length)
  }, [content])

  // 选择收信人类型
  const handleSelectRecipient = (key: string) => {
    setRecipientType(key)
    setCustomRecipient('')
  }

  // 切换情绪标签
  const handleToggleEmotion = (emotion: string) => {
    setSelectedEmotions(prev => 
      prev.includes(emotion) 
        ? prev.filter(e => e !== emotion)
        : [...prev, emotion]
    )
  }

  // 上传图片
  const handleUploadImage = () => {
    if (images.length >= 3) {
      Taro.showToast({ title: '最多上传3张图片', icon: 'none' })
      return
    }

    Taro.chooseImage({
      count: 3 - images.length,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        setImages(prev => [...prev, ...res.tempFilePaths])
      },
    })
  }

  // 删除图片
  const handleRemoveImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index))
  }

  // AI优化文字
  const handleAiOptimize = () => {
    if (!content.trim()) {
      Taro.showToast({ title: '请先写一些内容', icon: 'none' })
      return
    }
    setShowAiDialog(true)
  }

  // 执行AI优化
  const handleExecuteAiOptimize = async () => {
    if (!selectedAiStyle) {
      Taro.showToast({ title: '请选择风格', icon: 'none' })
      return
    }

    setIsAiLoading(true)
    try {
      const res = await Network.request({
        url: '/api/ai/optimize',
        method: 'POST',
        data: {
          content: content,
          style: selectedAiStyle,
        },
      })
      console.log('AI优化响应:', res.data)
      
      if (res.data?.code === 0 && res.data?.data?.optimized_content) {
        setContent(res.data.data.optimized_content)
        setShowAiDialog(false)
        Taro.showToast({ title: '优化完成', icon: 'success' })
      } else {
        Taro.showToast({ title: '优化失败', icon: 'error' })
      }
    } catch (error) {
      console.error('AI优化失败:', error)
      Taro.showToast({ title: '优化失败', icon: 'error' })
    } finally {
      setIsAiLoading(false)
    }
  }

  // 保存信件
  const handleSave = async () => {
    if (!recipientType && !customRecipient) {
      Taro.showToast({ title: '请选择收信人', icon: 'none' })
      return
    }
    if (!content.trim()) {
      Taro.showToast({ title: '请写信件内容', icon: 'none' })
      return
    }

    setIsSaving(true)
    try {
      const res = await Network.request({
        url: '/api/letters',
        method: 'POST',
        data: {
          recipient_type: recipientType,
          recipient_custom: customRecipient || undefined,
          content: content,
          images: images,
          emotion_tags: selectedEmotions,
          is_public: false,
        },
      })
      console.log('保存信件响应:', res.data)
      
      if (res.data?.code === 0) {
        Taro.showToast({ title: '保存成功', icon: 'success' })
        setTimeout(() => {
          Taro.navigateBack()
        }, 1500)
      } else {
        Taro.showToast({ title: '保存失败', icon: 'error' })
      }
    } catch (error) {
      console.error('保存信件失败:', error)
      Taro.showToast({ title: '保存失败', icon: 'error' })
    } finally {
      setIsSaving(false)
    }
  }

  // 匿名分享到公开墙
  const handleShare = async () => {
    if (!recipientType && !customRecipient) {
      Taro.showToast({ title: '请选择收信人', icon: 'none' })
      return
    }
    if (!content.trim()) {
      Taro.showToast({ title: '请写信件内容', icon: 'none' })
      return
    }

    Taro.showModal({
      title: '分享到公开墙',
      content: '信件将匿名发布到公开墙，确定分享吗？',
      success: async (res) => {
        if (res.confirm) {
          setIsSaving(true)
          try {
            const saveRes = await Network.request({
              url: '/api/letters',
              method: 'POST',
              data: {
                recipient_type: recipientType,
                recipient_custom: customRecipient || undefined,
                content: content,
                images: images,
                emotion_tags: selectedEmotions,
                is_public: true,
              },
            })
            console.log('分享信件响应:', saveRes.data)
            
            if (saveRes.data?.code === 0) {
              Taro.showToast({ title: '分享成功', icon: 'success' })
              setTimeout(() => {
                Taro.switchTab({ url: '/pages/wall/index' })
              }, 1500)
            } else {
              Taro.showToast({ title: '分享失败', icon: 'error' })
            }
          } catch (error) {
            console.error('分享信件失败:', error)
            Taro.showToast({ title: '分享失败', icon: 'error' })
          } finally {
            setIsSaving(false)
          }
        }
      },
    })
  }

  return (
    <View className="min-h-screen bg-background">
      {/* 顶部导航 */}
      <View className="flex items-center justify-between px-4 py-3 bg-card border-b border-border">
        <View onClick={() => Taro.navigateBack()}>
          <ArrowLeft size={20} color="#2E241A" />
        </View>
        <Text className="text-base font-semibold text-foreground">写一封信</Text>
        <View onClick={handleSave}>
          <Save size={20} color="#B8643A" />
        </View>
      </View>

      <ScrollView scrollY className="h-[calc(100vh-120px)]">
        {/* 收信人选择 */}
        <View className="px-4 pt-4 pb-2">
          <Text className="text-sm text-muted-foreground mb-3">选择收信人</Text>
          <View className="flex flex-wrap gap-2">
            {recipientTypes.map(type => {
              const IconComponent = type.icon
              const colors = getRecipientColor(type.key)
              return (
                <View
                  key={type.key}
                  className={`px-3 py-2 rounded-xl flex items-center gap-2 ${
                    recipientType === type.key 
                      ? `${colors.bgColor} border-2 border-primary` 
                      : 'bg-muted'
                  }`}
                  onClick={() => handleSelectRecipient(type.key)}
                >
                  <IconComponent size={16} color={colors.iconColor} />
                  <Text className={`text-sm ${recipientType === type.key ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                    {type.label}
                  </Text>
                </View>
              )
            })}
          </View>
        </View>

        {/* 快捷情绪标签 */}
        <View className="px-4 py-3">
          <Text className="text-sm text-muted-foreground mb-2">情绪标签</Text>
          <View className="flex flex-wrap gap-2">
            {emotionTags.map(emotion => (
              <View
                key={emotion}
                className={`px-3 py-1 rounded-full text-xs ${
                  selectedEmotions.includes(emotion)
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
                onClick={() => handleToggleEmotion(emotion)}
              >
                {emotion}
              </View>
            ))}
          </View>
        </View>

        {/* 图片上传区 */}
        <View className="px-4 py-3">
          <View className="flex items-center justify-between mb-2">
            <Text className="text-sm text-muted-foreground">添加图片</Text>
            <Text className="text-xs text-muted-foreground">最多3张</Text>
          </View>
          <View className="flex gap-2">
            {images.map((img, index) => (
              <View key={index} className="relative w-20 h-20 rounded-xl overflow-hidden">
                <Image src={img} className="w-full h-full" mode="aspectFill" />
                <View 
                  className="absolute top-1 right-1 w-5 h-5 bg-black bg-opacity-50 rounded-full flex items-center justify-center"
                  onClick={() => handleRemoveImage(index)}
                >
                  <X size={12} color="#FFFFFF" />
                </View>
              </View>
            ))}
            {images.length < 3 && (
              <View 
                className="w-20 h-20 bg-muted rounded-xl flex items-center justify-center border border-dashed border-border"
                onClick={handleUploadImage}
              >
                <Camera size={24} color="#6B5E4D" />
              </View>
            )}
          </View>
          <Text className="text-xs text-muted-foreground text-opacity-60 mt-2">
            你的信件采用 AES-256 加密存储，保障数据安全
          </Text>
        </View>

        {/* 信件内容区 */}
        <View className="px-4 py-3">
          <View className="bg-surface rounded-2xl p-4 shadow-card">
            <Textarea
              className="w-full min-h-[200px] text-sm text-foreground bg-transparent"
              placeholder="写出你想说的话..."
              value={content}
              onInput={(e) => setContent(e.detail.value)}
              maxlength={2000}
            />
            <View className="flex items-center justify-between pt-2 border-t border-border mt-2">
              <View 
                className="flex items-center gap-1 text-primary active:opacity-60"
                onClick={handleAiOptimize}
              >
                <Sparkles size={16} color="#B8643A" />
                <Text className="text-xs text-primary">AI优化文字</Text>
              </View>
              <Text className={`text-xs ${charCount > 2000 ? 'text-error' : 'text-muted-foreground'}`}>
                {charCount}/2000
              </Text>
            </View>
          </View>
        </View>

        {/* AI优化弹窗 */}
        {showAiDialog && (
          <View 
            style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-end', zIndex: 50 }}
            onClick={() => !isAiLoading && setShowAiDialog(false)}
          >
            <View 
              style={{ width: '100%', backgroundColor: '#FFFBF5', borderRadius: '16px 16px 0 0', padding: '16px' }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* 加载状态遮罩 */}
              {isAiLoading && (
                <View style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255,251,245,0.95)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRadius: '16px 16px 0 0', zIndex: 10 }}>
                  <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#B8643A', opacity: 0.8, marginBottom: 16 }} />
                  <Text style={{ color: '#2E241A', fontSize: 16, fontWeight: 500 }}>AI正在优化文字...</Text>
                  <Text style={{ color: '#6B5E4D', fontSize: 12, marginTop: 8 }}>请稍候，这可能需要几秒钟</Text>
                </View>
              )}
              <Text style={{ color: '#2E241A', fontSize: 16, fontWeight: 600, marginBottom: 16 }}>选择AI优化风格</Text>
              <View style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                {aiStyles.map(style => (
                  <View
                    key={style.key}
                    style={{ 
                      padding: '8px 16px', 
                      borderRadius: 12,
                      backgroundColor: selectedAiStyle === style.key ? '#B8643A' : '#F5E6D3',
                    }}
                    onClick={() => !isAiLoading && setSelectedAiStyle(style.key)}
                  >
                    <Text style={{ color: selectedAiStyle === style.key ? '#FFFFFF' : '#6B5E4D', fontSize: 14 }}>
                      {style.label}
                    </Text>
                  </View>
                ))}
              </View>
              <Button
                style={{ width: '100%', backgroundColor: '#B8643A', padding: '12px 0', borderRadius: 12 }}
                onClick={handleExecuteAiOptimize}
                disabled={isAiLoading}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 16 }}>{isAiLoading ? '优化中...' : '开始优化'}</Text>
              </Button>
            </View>
          </View>
        )}
      </ScrollView>

      {/* 底部操作区 */}
      <View className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-3">
        <View className="flex gap-3">
          <Button
            className="flex-1 bg-muted text-foreground py-3 rounded-xl"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? '保存中...' : '折好封存'}
          </Button>
          <Button
            className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl"
            onClick={handleShare}
            disabled={isSaving}
          >
            匿名分享
          </Button>
        </View>
      </View>
    </View>
  )
}

export default WritePage
