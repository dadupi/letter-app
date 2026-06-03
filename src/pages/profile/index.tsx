import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import {
  ChevronRight, Crown, Mail, Heart, Calendar, Download, Shield, Info, CircleQuestionMark, Sparkles
} from 'lucide-react-taro'
import './index.css'

// 功能入口配置
const menuItems = [
  { key: 'subscription', icon: Crown, label: '我的订阅', value: '未订阅', showArrow: true },
  { key: 'perspective', icon: Sparkles, label: '视角切换记录', value: '5次', showArrow: true },
  { key: 'export', icon: Download, label: '信件导出', showArrow: true },
  { key: 'privacy', icon: Shield, label: '隐私设置', showArrow: true },
  { key: 'about', icon: Info, label: '关于我们', showArrow: true },
  { key: 'developer', icon: Info, label: '开发者感悟', showArrow: true },
  { key: 'help', icon: CircleQuestionMark, label: '帮助与反馈', showArrow: true },
]

/**
 * 我的页面
 */
const ProfilePage = () => {
  const [isSubscribed] = useState(false)
  const [stats] = useState({
    letterCount: 8,
    healedCount: 3,
    usageDays: 28,
  })

  // 处理菜单点击
  const handleMenuClick = (key: string) => {
    switch (key) {
      case 'subscription':
        Taro.navigateTo({ url: '/pages/subscription/index' })
        break
      case 'perspective':
        Taro.navigateTo({ url: '/pages/perspective/index' })
        break
      case 'export':
        Taro.showModal({
          title: '信件导出',
          content: '是否将所有信件导出为 PDF 文件？',
          success: (res) => {
            if (res.confirm) {
              Taro.showToast({ title: '导出成功', icon: 'success' })
            }
          },
        })
        break
      case 'privacy':
        Taro.navigateTo({ url: '/pages/privacy/index' })
        break
      case 'about':
        Taro.navigateTo({ url: '/pages/about/index' })
        break
      case 'developer':
        Taro.navigateTo({ url: '/pages/developer-notes/index' })
        break
      case 'help':
        Taro.navigateTo({ url: '/pages/help/index' })
        break
    }
  }

  // 处理订阅
  const handleSubscribe = () => {
    Taro.showModal({
      title: '订阅解锁完整功能',
      content: '5.99元/月，解锁视角切换、释怀引导等完整功能',
      confirmText: '立即订阅',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({ title: '功能开发中', icon: 'none' })
        }
      },
    })
  }

  return (
    <View className="min-h-screen bg-background pb-16">
      {/* 用户信息区 */}
      <View className="px-4 pt-6 pb-4">
        <View className="flex items-center gap-4">
          <View className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center">
            <Text className="text-2xl text-primary font-semibold">初</Text>
          </View>
          <View className="flex-1">
            <Text className="text-lg font-semibold text-foreground">小初</Text>
            <Text className="text-sm text-muted-foreground">把心里的话，轻轻放下</Text>
          </View>
        </View>

        {/* 释怀进度 */}
        <View className="mt-4 bg-card rounded-xl p-3 shadow-card">
          <View className="flex items-center justify-between mb-2">
            <Text className="text-xs text-muted-foreground">我的释怀之路</Text>
            <Text className="text-xs text-primary font-medium">已释怀 {stats.healedCount} 封信</Text>
          </View>
          <View className="h-2 bg-muted rounded-full overflow-hidden">
            <View 
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${(stats.healedCount / stats.letterCount) * 100}%` }}
            />
          </View>
        </View>
      </View>

      {/* 统计卡片 */}
      <View className="px-4 pb-4">
        <View className="flex gap-3">
          <View className="flex-1 bg-card rounded-xl p-3 shadow-card text-center">
            <Mail size={20} color="#B8643A" className="mx-auto mb-1" />
            <Text className="text-xl font-bold text-foreground">{stats.letterCount}</Text>
            <Text className="text-xs text-muted-foreground block">已写信件</Text>
          </View>
          <View className="flex-1 bg-card rounded-xl p-3 shadow-card text-center">
            <Heart size={20} color="#6D7B45" className="mx-auto mb-1" />
            <Text className="text-xl font-bold text-foreground">{stats.healedCount}</Text>
            <Text className="text-xs text-muted-foreground block">释怀完成</Text>
          </View>
          <View className="flex-1 bg-card rounded-xl p-3 shadow-card text-center">
            <Calendar size={20} color="#D4915C" className="mx-auto mb-1" />
            <Text className="text-xl font-bold text-foreground">{stats.usageDays}</Text>
            <Text className="text-xs text-muted-foreground block">使用天数</Text>
          </View>
        </View>
      </View>

      {/* 订阅提示卡片 */}
      {!isSubscribed && (
        <View className="px-4 pb-4">
          <View 
            className="bg-gradient-to-r from-primary to-secondary rounded-xl p-4 shadow-float"
            onClick={handleSubscribe}
          >
            <View className="flex items-center justify-between">
              <View>
                <Text className="text-base font-semibold text-primary-foreground">解锁完整功能</Text>
                <Text className="text-xs text-primary-foreground text-opacity-80 mt-1">视角切换、释怀引导等完整功能</Text>
              </View>
              <View className="bg-primary-foreground bg-opacity-20 px-3 py-1 rounded-full">
                <Text className="text-sm text-primary-foreground font-medium">5.99元/月</Text>
              </View>
            </View>
          </View>
        </View>
      )}

      {/* 功能入口列表 */}
      <View className="px-4">
        <View className="bg-card rounded-xl shadow-card overflow-hidden">
          {menuItems.map((item, index) => {
            const IconComponent = item.icon
            return (
              <View
                key={item.key}
                className={`flex items-center justify-between p-4 active:bg-muted bg-opacity-50 ${
                  index !== menuItems.length - 1 ? 'border-b border-border' : ''
                }`}
                onClick={() => handleMenuClick(item.key)}
              >
                <View className="flex items-center gap-3">
                  <IconComponent size={18} color="#B8643A" className="text-muted-foreground" />
                  <Text className="text-sm text-foreground">{item.label}</Text>
                </View>
                <View className="flex items-center gap-2">
                  {item.value && (
                    <Text className="text-xs text-muted-foreground">{item.value}</Text>
                  )}
                  {item.showArrow && (
                    <ChevronRight size={16} color="#B8643A" className="text-muted-foreground" />
                  )}
                </View>
              </View>
            )
          })}
        </View>
      </View>

      {/* 版本信息 */}
      <View className="px-4 py-6 text-center">
        <Text className="text-xs text-muted-foreground text-opacity-50">还未寄出的信 v1.0.0</Text>
      </View>
    </View>
  )
}

export default ProfilePage
