import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import {
  HeartOff, Users, Sparkles, Clock, PawPrint, ShieldOff, Cloud,
  PenLine, Mail, Smile, Frown, Sparkle
} from 'lucide-react-taro'
import { Button } from '@/components/ui/button'
import './index.css'

// 写作灵感引导语
const inspirations = [
  { text: '你是不是想要给前任写一封原谅他的信？', type: 'ex' },
  { text: '你有没有想过感谢自己的班主任？', type: 'old-friend' },
  { text: '我可爱的花花，今天是你走丢的第122天，妈妈想你了', type: 'pet' },
  { text: '嘿，小凯，我今天又为你折了一只千纸鹤，继续默默的祝福你', type: 'old-friend' },
  { text: '爸，我终于理解了你当年的沉默', type: 'parents' },
  { text: '致十年后的自己：希望你还记得今天的勇气', type: 'self' },
  { text: '那些伤害过我的话，今天我选择放下', type: 'hurter' },
  { text: '奶奶，你走后的第三个春节，我学会包饺子了', type: 'departed' },
]

// 收信人类型
const recipientTypes = [
  { key: 'all', label: '全部' },
  { key: 'ex', label: '前任' },
  { key: 'parents', label: '父母' },
  { key: 'self', label: '自己' },
  { key: 'old-friend', label: '故人' },
  { key: 'hurter', label: '伤害者' },
  { key: 'pet', label: '宠物' },
  { key: 'departed', label: '逝者' },
]

// 模拟信件数据
const mockLetters = [
  { id: '1', type: 'ex', label: '给前任', time: '昨天', content: '其实一直想跟你说声对不起，那年夏天我太年轻了，不懂得珍惜你给的好...', status: 'pending' },
  { id: '2', type: 'parents', label: '给父母', time: '3天前', content: '爸、妈，我知道你们是为我好，但我真的想按自己的方式活一次...', status: 'healed' },
  { id: '3', type: 'self', label: '给自己', time: '1周前', content: '亲爱的自己，这一年你辛苦了。虽然有很多遗憾，但你已经做得很好了...', status: 'pending' },
  { id: '4', type: 'pet', label: '给花花', time: '2周前', content: '小家伙，你走丢的那天，我把整个小区都找遍了...', status: 'pending' },
  { id: '5', type: 'departed', label: '给奶奶', time: '1个月前', content: '奶奶，又到了吃饺子的日子，这次我学会了你教我的那个馅料...', status: 'healed' },
  { id: '6', type: 'hurter', label: '给伤害者', time: '2个月前', content: '那些话一直压在我心里，今天我终于可以说出来了...', status: 'pending' },
]

// 获取收信人图标
const getRecipientIcon = (type: string) => {
  const icons: Record<string, typeof HeartOff> = {
    ex: HeartOff,
    parents: Users,
    self: Sparkles,
    'old-friend': Clock,
    pet: PawPrint,
    hurter: ShieldOff,
    departed: Cloud,
  }
  return icons[type] || Mail
}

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
 * 信箱页面
 */
const MailboxPage = () => {
  const [currentInspiration, setCurrentInspiration] = useState(0)
  const [activeFilter, setActiveFilter] = useState('all')
  const letters = mockLetters

  // 引导语轮播
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentInspiration(prev => (prev + 1) % inspirations.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  // 筛选信件
  const filteredLetters = activeFilter === 'all' 
    ? letters 
    : letters.filter(l => l.type === activeFilter)

  // 统计数据
  const stats = {
    total: letters.length,
    pending: letters.filter(l => l.status === 'pending').length,
    healed: letters.filter(l => l.status === 'healed').length,
  }

  // 跳转到写信页
  const handleWriteLetter = (type?: string) => {
    const url = type ? `/pages/write/index?type=${type}` : '/pages/write/index'
    Taro.navigateTo({ url })
  }

  // 跳转到信件详情
  const handleLetterDetail = (id: string) => {
    Taro.navigateTo({ url: `/pages/letter-detail/index?id=${id}` })
  }

  return (
    <View className="min-h-screen bg-background pb-20">
      {/* 写作灵感轮播 */}
      <View className="px-4 pt-4 pb-4">
        <View className="bg-card rounded-2xl p-4 shadow-card">
          <View className="flex items-center gap-2 mb-2">
            <Sparkle size={16} color="#B8643A" />
            <Text className="text-xs font-medium text-muted-foreground">写作灵感</Text>
          </View>
          <View className="flex items-start gap-3">
            <Text className="flex-1 text-sm text-foreground leading-relaxed">
              {inspirations[currentInspiration].text}
            </Text>
            <Button
              size="sm"
              className="bg-primary-container text-primary px-3 py-1 rounded-full text-xs"
              onClick={() => handleWriteLetter(inspirations[currentInspiration].type)}
            >
              <Text className="text-primary">写一封</Text>
            </Button>
          </View>
          {/* 轮播指示器 */}
          <View className="flex justify-center gap-1 mt-3">
            {inspirations.map((_, index) => (
              <View
                key={index}
                className={`w-1 h-1 rounded-full transition-all ${
                  index === currentInspiration ? 'bg-primary w-3' : 'bg-muted-foreground bg-muted'
                }`}
              />
            ))}
          </View>
        </View>
      </View>

      {/* 信件统计 */}
      <View className="px-4 pb-4">
        <View className="flex items-center gap-4">
          <View className="flex items-center gap-1">
            <Mail size={14} color="#6B5E4D" />
            <Text className="text-sm text-muted-foreground">共<Text className="text-foreground font-semibold">{stats.total}</Text>封信</Text>
          </View>
          <View className="flex items-center gap-1">
            <Frown size={14} color="#D4915C" />
            <Text className="text-sm text-muted-foreground">待释怀<Text className="text-warning font-semibold">{stats.pending}</Text>封</Text>
          </View>
          <View className="flex items-center gap-1">
            <Smile size={14} color="#6D7B45" />
            <Text className="text-sm text-muted-foreground">已释怀<Text className="text-success font-semibold">{stats.healed}</Text>封</Text>
          </View>
        </View>
      </View>

      {/* 筛选标签 */}
      <ScrollView scrollX className="px-4 pb-4 whitespace-nowrap">
        <View className="flex gap-2 inline-flex">
          {recipientTypes.map(type => (
            <View
              key={type.key}
              className={`px-3 py-2 rounded-full text-xs font-medium flex-shrink-0 ${
                activeFilter === type.key
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}
              onClick={() => setActiveFilter(type.key)}
            >
              {type.label}
            </View>
          ))}
        </View>
      </ScrollView>

      {/* 信件列表 */}
      <View className="px-4 space-y-3">
        {filteredLetters.length > 0 ? (
          filteredLetters.map(letter => {
            const IconComponent = getRecipientIcon(letter.type)
            const colors = getRecipientColor(letter.type)
            return (
              <View
                key={letter.id}
                className="bg-card rounded-2xl p-4 shadow-card active:scale-98 transition-all"
                onClick={() => handleLetterDetail(letter.id)}
              >
                <View className="flex items-start gap-3">
                  <View className={`w-10 h-10 ${colors.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <IconComponent size={20} color={colors.iconColor} />
                  </View>
                  <View className="flex-1 min-w-0">
                    <View className="flex items-center justify-between gap-2">
                      <View className="flex items-center gap-2">
                        <Text className="text-sm font-semibold text-foreground">{letter.label}</Text>
                        <View className={`px-2 py-1 rounded-full text-[10px] ${
                          letter.status === 'healed' 
                            ? 'bg-green-100 text-success' 
                            : 'bg-amber-100 text-warning'
                        }`}
                        >
                          {letter.status === 'healed' ? '已释怀' : '释怀中'}
                        </View>
                      </View>
                      <Text className="text-xs text-muted-foreground flex-shrink-0">{letter.time}</Text>
                    </View>
                    <Text className="text-xs text-muted-foreground mt-1 line-clamp-2">{letter.content}</Text>
                  </View>
                </View>
              </View>
            )
          })
        ) : (
          <View className="flex flex-col items-center justify-center py-16">
            <Mail size={48} color="#B8643A" className="text-muted-foreground text-opacity-30 mb-4" />
            <Text className="text-sm text-muted-foreground mb-2">还没有信件</Text>
            <Text className="text-xs text-muted-foreground text-opacity-60 mb-4">写下你的第一封信，开启释怀之旅</Text>
            <Button
              className="bg-primary text-primary-foreground px-6 py-2 rounded-full"
              onClick={() => handleWriteLetter()}
            >
              写第一封信
            </Button>
          </View>
        )}
      </View>

      {/* 悬浮写信按钮 */}
      <View
        className="fixed right-4 bottom-20 w-14 h-14 bg-primary rounded-full shadow-float flex items-center justify-center"
        onClick={() => handleWriteLetter()}
      >
        <PenLine size={24} color="#FFFFFF" />
      </View>
    </View>
  )
}

export default MailboxPage
