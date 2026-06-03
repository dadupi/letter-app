import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import { ArrowLeft, Flame, Archive, Send } from 'lucide-react-taro'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import './index.css'

// 步骤数据
const steps = [
  {
    title: '确认心意',
    aiPrompt: '这封信，你真正想说的是什么？是告别、是感谢、还是原谅？',
    placeholder: '写下你想说的话...',
  },
  {
    title: '表达情绪',
    aiPrompt: '还有什么没说出口的情绪吗？遗憾、不舍、还是释然？',
    placeholder: '写下你的情绪...',
    emotionTags: ['不舍', '心疼', '愤怒', '委屈', '理解', '释然'],
  },
  {
    title: '告别仪式',
    aiPrompt: '选择一种仪式，完成这场告别。',
    rituals: [
      { key: 'burn', label: '烧掉', desc: '让火焰带走执念', icon: Flame, color: 'text-error', bgColor: 'bg-red-100', iconColor: '#DC2626' },
      { key: 'seal', label: '封存', desc: '把回忆收进信封', icon: Archive, color: 'text-warning', bgColor: 'bg-amber-100', iconColor: '#D97706' },
      { key: 'fly', label: '放飞', desc: '让信件随风而去', icon: Send, color: 'text-primary', bgColor: 'bg-primary-container', iconColor: '#B8643A' },
    ],
  },
  {
    title: '给自己的回信',
    aiPrompt: '写一封给自己的回信，告诉未来的你：一切都过去了。',
    placeholder: '写给自己...',
    aiDraft: '亲爱的自己，\n\n你勇敢地完成了这场告别。那些曾经放不下的，终究会变成生命中一段普通的回忆。未来会更好，因为你选择了向前走。\n\n继续加油。',
  },
]

/**
 * 释怀引导页
 */
const HealingPage = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [userInput, setUserInput] = useState('')
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([])
  const [selectedRitual, setSelectedRitual] = useState('')
  const [isCompleted, setIsCompleted] = useState(false)

  const step = steps[currentStep]

  // 切换情绪
  const handleToggleEmotion = (emotion: string) => {
    setSelectedEmotions(prev => 
      prev.includes(emotion) ? prev.filter(e => e !== emotion) : [...prev, emotion]
    )
  }

  // 下一步
  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1)
      setUserInput('')
    } else {
      // 完成释怀
      setIsCompleted(true)
    }
  }

  // 上一步
  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
      setUserInput('')
    }
  }

  // 完成仪式
  const handleCompleteRitual = () => {
    Taro.showToast({ title: '仪式完成', icon: 'success' })
    setTimeout(() => {
      handleNext()
    }, 1000)
  }

  // 返回首页
  const handleBackHome = () => {
    Taro.switchTab({ url: '/pages/index/index' })
  }

  // 查看信件
  const handleViewLetter = () => {
    Taro.navigateTo({ url: '/pages/letter-detail/index' })
  }

  // 完成页面
  if (isCompleted) {
    return (
      <View className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
        <View className="w-20 h-20 bg-primary-container rounded-full flex items-center justify-center mb-4">
          <Text className="text-4xl">🎉</Text>
        </View>
        <Text className="block text-xl font-bold text-foreground text-center mb-2">
          恭喜你，完成了一次释怀之旅
        </Text>
        <Text className="block text-sm text-muted-foreground text-center mb-6">
          你已经迈出了最重要的一步
        </Text>
        <View className="bg-surface rounded-2xl p-4 w-full mb-6 shadow-card">
          <Text className="block text-xs text-muted-foreground mb-2">释怀证书</Text>
          <Text className="block text-sm text-foreground">
            获得成就：勇敢告别者
          </Text>
          <Text className="block text-xs text-muted-foreground mt-2">
            {new Date().toLocaleDateString('zh-CN')}
          </Text>
        </View>
        <View className="flex gap-3 w-full">
          <Button className="flex-1 bg-muted text-foreground py-3 rounded-xl" onClick={handleViewLetter}>
            查看信件
          </Button>
          <Button className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl" onClick={handleBackHome}>
            返回首页
          </Button>
        </View>
      </View>
    )
  }

  return (
    <View className="min-h-screen bg-background">
      {/* 顶部导航 */}
      <View className="flex items-center justify-between px-4 py-3 bg-card border-b border-border">
        <View onClick={() => Taro.navigateBack()}>
          <ArrowLeft size={20} color="#B8643A" className="text-foreground" />
        </View>
        <Text className="text-base font-semibold text-foreground">释怀之旅</Text>
        <View className="w-5" />
      </View>

      {/* 进度指示器 */}
      <View className="px-4 py-3 bg-card border-b border-border">
        <View className="flex items-center justify-between mb-2">
          <Text className="text-xs text-muted-foreground">第 {currentStep + 1} 步 / 共 {steps.length} 步</Text>
          <Text className="text-xs text-primary">{step.title}</Text>
        </View>
        <View className="h-1 bg-muted rounded-full overflow-hidden">
          <View 
            className="h-full bg-primary transition-all"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </View>
      </View>

      <ScrollView scrollY className="h-[calc(100vh-160px)]">
        <View className="px-4 py-4">
          {/* AI 引导语 */}
          <View className="bg-primary-container rounded-xl p-4 mb-4">
            <Text className="block text-xs text-primary mb-1">AI 引导</Text>
            <Text className="block text-sm text-foreground">{step.aiPrompt}</Text>
          </View>

          {/* 步骤 1 & 2: 输入区 */}
          {(currentStep === 0 || currentStep === 1) && (
            <>
              <View className="bg-surface rounded-2xl p-4 mb-4 shadow-card">
                <Textarea
                  className="w-full min-h-[100px] text-sm text-foreground bg-transparent"
                  placeholder={step.placeholder}
                  value={userInput}
                  onInput={(e) => setUserInput(e.detail.value)}
                />
              </View>
              {/* 情绪标签 */}
              {step.emotionTags && (
                <View className="flex flex-wrap gap-2 mb-4">
                  {step.emotionTags.map(emotion => (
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
              )}
            </>
          )}

          {/* 步骤 3: 仪式选择 */}
          {currentStep === 2 && step.rituals && (
            <View className="space-y-3 mb-4">
              {step.rituals.map(ritual => {
                const IconComponent = ritual.icon
                return (
                  <View
                    key={ritual.key}
                    className={`p-4 rounded-xl border-2 ${
                      selectedRitual === ritual.key 
                        ? 'border-primary bg-primary-container' 
                        : 'border-border bg-card'
                    }`}
                    onClick={() => setSelectedRitual(ritual.key)}
                  >
                    <View className="flex items-center gap-3">
                      <View className={`w-10 h-10 rounded-full ${ritual.bgColor} flex items-center justify-center`}>
                        <IconComponent size={20} color={ritual.iconColor} />
                      </View>
                      <View>
                        <Text className="block text-sm font-semibold text-foreground">{ritual.label}</Text>
                        <Text className="block text-xs text-muted-foreground">{ritual.desc}</Text>
                      </View>
                    </View>
                  </View>
                )
              })}
            </View>
          )}

          {/* 步骤 4: 给自己的回信 */}
          {currentStep === 3 && (
            <>
              <View className="bg-surface rounded-2xl p-4 mb-4 shadow-card">
                <Textarea
                  className="w-full min-h-[120px] text-sm text-foreground bg-transparent"
                  placeholder={step.placeholder}
                  value={userInput}
                  onInput={(e) => setUserInput(e.detail.value)}
                />
              </View>
              {step.aiDraft && (
                <View className="bg-muted rounded-xl p-3 mb-4">
                  <Text className="block text-xs text-muted-foreground mb-1">AI 参考草稿</Text>
                  <Text className="block text-sm text-foreground whitespace-pre-wrap">{step.aiDraft}</Text>
                </View>
              )}
            </>
          )}

          {/* 订阅提示 */}
          <View className="bg-primary-container rounded-xl p-3 mb-4">
            <Text className="block text-xs text-primary text-center">
              释怀引导需要订阅解锁 · 5.99元/月
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* 底部操作 */}
      <View className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-3">
        <View className="flex gap-3">
          {currentStep > 0 && (
            <Button className="flex-1 bg-muted text-foreground py-3 rounded-xl" onClick={handlePrev}>
              上一步
            </Button>
          )}
          <Button 
            className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl"
            onClick={currentStep === 2 && selectedRitual ? handleCompleteRitual : handleNext}
          >
            {currentStep === steps.length - 1 ? '完成释怀' : '下一步'}
          </Button>
        </View>
      </View>
    </View>
  )
}

export default HealingPage
