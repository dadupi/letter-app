import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import { ArrowLeft, RefreshCw, Users, CircleUser, Clock } from 'lucide-react-taro'
import { Button } from '@/components/ui/button'
import './index.css'

// 视角类型
const perspectives = [
  { 
    key: 'other', 
    title: '对方视角', 
    desc: '他/她可能也在想什么',
    icon: CircleUser,
    color: 'text-primary',
    bgColor: 'bg-primary-container',
    iconColor: '#B8643A',
  },
  { 
    key: 'observer', 
    title: '旁观者视角', 
    desc: '一个冷静的朋友会怎么看',
    icon: Users,
    color: 'text-secondary',
    bgColor: 'bg-secondary-container',
    iconColor: '#6D7B45',
  },
  { 
    key: 'future', 
    title: '未来视角', 
    desc: '5年后的你会怎么评价',
    icon: Clock,
    color: 'text-amber-600',
    bgColor: 'bg-amber-100',
    iconColor: '#D97706',
  },
]

// AI 推演内容（模拟）
const aiResponses: Record<string, string> = {
  other: `如果她能看到这封信，她可能会这样想：

"原来他记得那家咖啡店。分开后我也路过几次，每次都想进去，却又不敢。我知道我没有资格期待什么，但看到他过得好，我也就放心了。有些感情，错过了就是错过了。希望他能遇到更好的人。"

—— AI 推演，不代表真实想法`,
  observer: `作为旁观者，我想对你说：

你们的故事里没有对错，只有错过。删除联系方式是勇敢的，但记忆是删不掉的。那杯没点的拿铁，其实是你给自己的仪式感——告诉自己，新的生活开始了。

三个月很短，允许自己还做不到"完全放下"。能写下这些文字，说明你已经在走出来了。`,
  future: `亲爱的五年后的你：

你还记得那家咖啡店吗？还记得那个下意识掏手机的动作吗？

五年后的今天，你应该已经释然了。那些曾经让你辗转难眠的人和事，现在不过是生命中一段普通的插曲。你会感谢当年的自己，勇敢地写了那封信，勇敢地选择了放下。

未来会更好的，相信我。`,
}

/**
 * 视角切换页
 */
const PerspectivePage = () => {
  const [selectedPerspective, setSelectedPerspective] = useState('')
  const [showResult, setShowResult] = useState(false)
  const [aiContent, setAiContent] = useState('')

  // 选择视角
  const handleSelectPerspective = (key: string) => {
    setSelectedPerspective(key)
    setShowResult(false)
    setAiContent('')
  }

  // 开始推演
  const handleStartInference = () => {
    if (!selectedPerspective) {
      Taro.showToast({ title: '请选择一个视角', icon: 'none' })
      return
    }

    // 模拟 AI 推演
    setTimeout(() => {
      setAiContent(aiResponses[selectedPerspective])
      setShowResult(true)
    }, 1000)
  }

  // 换一个视角
  const handleReset = () => {
    setSelectedPerspective('')
    setShowResult(false)
    setAiContent('')
  }

  // 开始释怀之旅
  const handleStartHealing = () => {
    Taro.navigateTo({ url: '/pages/healing/index' })
  }

  return (
    <View className="min-h-screen bg-background">
      {/* 顶部导航 */}
      <View className="flex items-center justify-between px-4 py-3 bg-card border-b border-border">
        <View onClick={() => Taro.navigateBack()}>
          <ArrowLeft size={20} color="#B8643A" className="text-foreground" />
        </View>
        <Text className="text-base font-semibold text-foreground">换一双眼睛看</Text>
        <View className="w-5" />
      </View>

      <ScrollView scrollY className="h-[calc(100vh-60px)]">
        {/* 说明区 */}
        <View className="px-4 py-4">
          <Text className="block text-sm text-muted-foreground text-center">
            AI 会基于你的信，推演不同视角下的感受
          </Text>
          <Text className="block text-xs text-muted-foreground text-opacity-60 text-center mt-1">
            这是 AI 推演，不代表真实想法
          </Text>
        </View>

        {/* 视角选择 */}
        <View className="px-4">
          <Text className="block text-sm font-semibold text-foreground mb-3">选择一个视角</Text>
          <View className="space-y-3">
            {perspectives.map(p => {
              const IconComponent = p.icon
              return (
                <View
                  key={p.key}
                  className={`p-4 rounded-xl border-2 ${
                    selectedPerspective === p.key 
                      ? 'border-primary bg-primary-container' 
                      : 'border-border bg-card'
                  }`}
                  onClick={() => handleSelectPerspective(p.key)}
                >
                  <View className="flex items-center gap-3">
                    <View className={`w-10 h-10 rounded-full ${p.bgColor} flex items-center justify-center`}>
                      <IconComponent size={20} color={p.iconColor} />
                    </View>
                    <View>
                      <Text className="block text-sm font-semibold text-foreground">{p.title}</Text>
                      <Text className="block text-xs text-muted-foreground">{p.desc}</Text>
                    </View>
                  </View>
                </View>
              )
            })}
          </View>
        </View>

        {/* 信件摘要 */}
        <View className="px-4 py-4">
          <View className="bg-muted rounded-xl p-3">
            <Text className="block text-xs text-muted-foreground mb-1">当前信件</Text>
            <Text className="block text-sm text-foreground line-clamp-2">
              分开已经三个月了。我删掉了所有关于你的联系方式...
            </Text>
          </View>
        </View>

        {/* 开始推演按钮 */}
        {!showResult && (
          <View className="px-4 pb-4">
            <Button 
              className="w-full bg-primary text-primary-foreground py-3 rounded-xl"
              onClick={handleStartInference}
            >
              开始推演
            </Button>
          </View>
        )}

        {/* AI 推演结果 */}
        {showResult && aiContent && (
          <View className="px-4 pb-4">
            <View className="bg-primary-container rounded-2xl p-4">
              <Text className="block text-xs text-primary mb-2">AI 推演结果</Text>
              <Text className="block text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                {aiContent}
              </Text>
            </View>
          </View>
        )}

        {/* 底部操作 */}
        {showResult && (
          <View className="px-4 pb-6">
            <View className="flex gap-3 mb-3">
              <View 
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-muted active:opacity-60"
                onClick={handleReset}
              >
                <RefreshCw size={16} color="#B8643A" className="text-muted-foreground" />
                <Text className="text-sm text-muted-foreground">换一个视角</Text>
              </View>
            </View>
            <Button 
              className="w-full bg-primary text-primary-foreground py-3 rounded-xl"
              onClick={handleStartHealing}
            >
              开始释怀之旅
            </Button>
            <Text className="block text-xs text-muted-foreground text-opacity-60 text-center mt-2">
              释怀引导需要订阅解锁
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  )
}

export default PerspectivePage
