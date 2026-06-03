import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import {
  HeartOff, Users, Sparkles, Clock, PawPrint, ShieldOff, Cloud, Plus,
  PenLine, ChevronRight, Quote, ShieldCheck, Lock, UserX, Trash2
} from 'lucide-react-taro'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import './index.css'

// 收信人类型配置（iconColor 使用具体色值，适配 lucide-react-taro）
const recipientTypes = [
  { key: 'ex', label: '前任', icon: HeartOff, iconColor: '#B8643A', bgColor: 'bg-primary-container' },
  { key: 'parents', label: '父母', icon: Users, iconColor: '#6D7B45', bgColor: 'bg-secondary-container' },
  { key: 'self', label: '自己', icon: Sparkles, iconColor: '#D4915C', bgColor: 'bg-amber-100' },
  { key: 'old-friend', label: '故人', icon: Clock, iconColor: '#B8643A', bgColor: 'bg-primary-container' },
  { key: 'pet', label: '宠物', icon: PawPrint, iconColor: '#B45309', bgColor: 'bg-amber-100' },
  { key: 'hurter', label: '伤害者', icon: ShieldOff, iconColor: '#C75050', bgColor: 'bg-red-100' },
  { key: 'departed', label: '逝者', icon: Cloud, iconColor: '#64748B', bgColor: 'bg-slate-100' },
  { key: 'custom', label: '自定义', icon: Plus, iconColor: '#6B5E4D', bgColor: 'bg-muted' },
]

// 情感语录
const quotes = [
  { text: '"你那里下雪了吗？"', author: '一句想说却没说出口的问候' },
  { text: '"有些话，寄不出去才能抵达心底。写信不是为了寄出，而是为了放下。"', author: '还未寄出的信' },
  { text: '"世间最动人的浪漫，从来不是一时的轰轰烈烈，而是长久的不离不弃。"', author: '《给阿嫲的情书》' },
  { text: '"真正的情书，从不是风花雪月的誓言，而是岁岁年年的坚守。"', author: '《给阿嫲的情书》' },
]

// 最近信件模拟数据
const recentLetters = [
  { id: '1', type: 'ex', label: '给前任', time: '昨天', content: '其实一直想跟你说声对不起，那年夏天我太年轻了，不懂得珍惜你给的好...' },
  { id: '2', type: 'parents', label: '给父母', time: '3天前', content: '爸、妈，我知道你们是为我好，但我真的想按自己的方式活一次...' },
  { id: '3', type: 'self', label: '给自己', time: '1周前', content: '亲爱的自己，这一年你辛苦了。虽然有很多遗憾，但你已经做得很好了...' },
]

// 获取收信人类型配置
const getRecipientConfig = (type: string) => recipientTypes.find(r => r.key === type) || recipientTypes[7]

/**
 * 首页
 */
const IndexPage = () => {
  const [currentQuote, setCurrentQuote] = useState(0)
  const [showPrivacyModal, setShowPrivacyModal] = useState(false)

  // 语录轮播
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentQuote(prev => (prev + 1) % quotes.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  // 跳转到写信页
  const handleWriteLetter = (type?: string) => {
    const url = type ? `/pages/write/index?type=${type}` : '/pages/write/index'
    Taro.navigateTo({ url })
  }

  // 跳转到信件详情
  const handleLetterDetail = (id: string) => {
    Taro.navigateTo({ url: `/pages/letter-detail/index?id=${id}` })
  }

  // 跳转到信箱
  const handleGoToMailbox = () => {
    Taro.switchTab({ url: '/pages/mailbox/index' })
  }

  return (
    <View className="min-h-screen bg-background">
      {/* 欢迎区域 */}
      <View className="px-4 pt-6 pb-4">
        <Text className="block text-xl font-bold text-foreground leading-relaxed">有些话，说出来才能放下</Text>
        <Text className="block text-sm text-muted-foreground mt-2 leading-relaxed">这里是你的秘密花园，写给那些想说却说不出口的话</Text>
      </View>

      {/* 快速写信入口 */}
      <View className="px-4 pb-6">
        <Button
          className="w-full bg-primary py-4 rounded-2xl text-base font-semibold shadow-float flex flex-row items-center justify-center"
          onClick={() => handleWriteLetter()}
        >
          <PenLine size={20} color="#ffffff" className="mr-2" />
          <Text className="text-white font-semibold">写一封信</Text>
        </Button>
      </View>

      {/* 收信人类型快捷入口 */}
      <View className="px-4 pb-6">
        <Text className="block text-sm font-semibold text-foreground mb-3">选择收信人</Text>
        <View className="grid grid-cols-4 gap-2">
          {recipientTypes.map(item => {
            const IconComponent = item.icon
            return (
              <View
                key={item.key}
                className="bg-card rounded-xl p-3 shadow-card active:scale-95 transition-all"
                onClick={() => handleWriteLetter(item.key)}
              >
                <View className={`w-9 h-9 ${item.bgColor} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                  <IconComponent size={16} color={item.iconColor} />
                </View>
                <Text className="block text-xs font-medium text-foreground text-center">{item.label}</Text>
              </View>
            )
          })}
        </View>
      </View>

      {/* 最近信件预览 */}
      <View className="px-4 pb-6">
        <View className="flex items-center justify-between mb-3">
          <Text className="text-sm font-semibold text-foreground">最近信件</Text>
          <View className="flex items-center text-xs text-primary font-medium" onClick={handleGoToMailbox}>
            <Text className="text-primary">查看全部</Text>
            <ChevronRight size={14} color="#B8643A" className="text-primary ml-1" />
          </View>
        </View>
        <View className="space-y-3">
          {recentLetters.map(letter => {
            const config = getRecipientConfig(letter.type)
            const IconComponent = config.icon
            return (
              <View
                key={letter.id}
                className="bg-card rounded-2xl p-4 shadow-card active:scale-98 transition-all"
                onClick={() => handleLetterDetail(letter.id)}
              >
                <View className="flex items-start gap-3">
                  <View className={`w-10 h-10 ${config.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <IconComponent size={20} color={config.iconColor} />
                  </View>
                  <View className="flex-1 min-w-0">
                    <View className="flex items-center justify-between gap-2">
                      <Text className="text-sm font-semibold text-foreground truncate">{letter.label}</Text>
                      <Text className="text-xs text-muted-foreground flex-shrink-0">{letter.time}</Text>
                    </View>
                    <Text className="text-xs text-muted-foreground mt-1 line-clamp-2">{letter.content}</Text>
                  </View>
                </View>
              </View>
            )
          })}
        </View>
      </View>

      {/* 情感语录轮播 */}
      <View className="px-4 pb-8">
        <View className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant">
          <View className="flex items-start gap-3">
            <Quote size={20} color="#B8643A" className="flex-shrink-0 mt-1" style={{ opacity: 0.4 }} />
            <View className="flex-1">
              <View className="relative overflow-hidden">
                <Text className="text-sm text-muted-foreground leading-relaxed italic">
                  {quotes[currentQuote].text}
                </Text>
                <Text className="block text-xs text-muted-foreground mt-2" style={{ opacity: 0.6 }}>
                  —— {quotes[currentQuote].author}
                </Text>
              </View>
              {/* 轮播指示器 */}
              <View className="flex justify-center gap-2 mt-3">
                {quotes.map((_, index) => (
                  <View
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentQuote ? 'bg-primary' : 'bg-muted-foreground'
                    }`}
                    style={{ opacity: index === currentQuote ? 1 : 0.2 }}
                  />
                ))}
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* 隐私安全提示 */}
      <View className="px-4 pb-8">
        <View
          className="bg-muted rounded-2xl p-4 shadow-card active:scale-98 transition-all"
          onClick={() => setShowPrivacyModal(true)}
        >
          <View className="flex items-center gap-3">
            <View className="w-10 h-10 bg-success rounded-xl flex items-center justify-center flex-shrink-0" style={{ opacity: 0.15 }}>
              <ShieldCheck size={20} color="#6D7B45" />
            </View>
            <View className="flex-1">
              <Text className="block text-sm font-semibold text-foreground">你的秘密，只有你知道</Text>
              <Text className="block text-xs text-muted-foreground mt-1">端到端加密 · 本地存储 · 匿名保护</Text>
            </View>
            <ChevronRight size={20} color="#6B5E4D" />
          </View>
        </View>
      </View>

      {/* 隐私安全弹窗 */}
      <Dialog open={showPrivacyModal} onOpenChange={setShowPrivacyModal}>
        <DialogContent className="bg-card rounded-t-3xl p-6 pb-8 max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-foreground">隐私安全承诺</DialogTitle>
          </DialogHeader>
          
          <View className="space-y-4 mt-4">
            {/* 数据加密 */}
            <View className="flex gap-3">
              <View className="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center flex-shrink-0">
                <Lock size={20} color="#B8643A" />
              </View>
              <View>
                <Text className="block text-sm font-semibold text-foreground">数据加密</Text>
                <Text className="block text-xs text-muted-foreground mt-1">你的信件采用 AES-256 加密存储，保障数据安全</Text>
              </View>
            </View>

            {/* 匿名保护 */}
            <View className="flex gap-3">
              <View className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <UserX size={20} color="#D4915C" />
              </View>
              <View>
                <Text className="block text-sm font-semibold text-foreground">匿名保护</Text>
                <Text className="block text-xs text-muted-foreground mt-1">公开墙信件自动匿名，他人无法知道你是谁</Text>
              </View>
            </View>

            {/* 最小化采集 */}
            <View className="flex gap-3">
              <View className="w-10 h-10 bg-secondary-container rounded-xl flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={20} color="#6D7B45" />
              </View>
              <View>
                <Text className="block text-sm font-semibold text-foreground">最小化信息采集</Text>
                <Text className="block text-xs text-muted-foreground mt-1">我们只收集必要信息，不会读取你的通讯录或相册</Text>
              </View>
            </View>

            {/* 一键清空 */}
            <View className="flex gap-3">
              <View className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Trash2 size={20} color="#C75050" />
              </View>
              <View>
                <Text className="block text-sm font-semibold text-foreground">一键清空</Text>
                <Text className="block text-xs text-muted-foreground mt-1">你可以随时删除所有数据，不留任何痕迹</Text>
              </View>
            </View>
          </View>
        </DialogContent>
      </Dialog>
    </View>
  )
}

export default IndexPage
